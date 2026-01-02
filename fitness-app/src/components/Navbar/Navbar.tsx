import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { storage } from "../../assets/firebaseConfig";
import { ref, getDownloadURL } from 'firebase/storage';
import "./Navbar.css";

interface NavbarProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  onAboutClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isLoggedIn, setIsLoggedIn, onAboutClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [imageUrl, setImageUrl] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const imageRef = ref(storage, 'gs://taskmanager-b3c80.appspot.com/Fitness_Tracker-removebg-preview.png');
        const url = await getDownloadURL(imageRef);
        setImageUrl(url);
      } catch (error) {
        console.error('Error fetching image:', error);
      }
    };
    fetchImage();
  }, []);

  const handleLogoutClick = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/users/logout', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        setIsLoggedIn(false);
        navigate('/');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isActive = (path: string) => location.pathname === path ? "active" : "";

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-logo">
        {imageUrl ? <img src={imageUrl} alt="Logo" /> : <div className="logo-placeholder">FitTrack</div>}
      </Link>

      <div className="nav-links">
        <Link to="/" className={isActive("/")}>Home</Link>
        <a href="#about" className={`about-link ${isActive("#about")}`} onClick={onAboutClick}>About</a>
        <Link to="/profile" className={isActive("/profile")}>Profile</Link>

        {isLoggedIn ? (
          <button onClick={handleLogoutClick} className="logout-btn">
            LogOut
          </button>
        ) : (
          <button onClick={() => navigate('/login')} className="login-btn">
            LogIn
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
