import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import './HomeBanner3.css';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const HomeBanner3 = () => {
  const navigate = useNavigate();
  const [exercisePlans, setExercisePlans] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getExercisePlans = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/exercise-plans/`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch exercise plans');
      }

      const result = await response.json();
      setExercisePlans(result);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching exercise plans:', error);
      setError('Failed to fetch exercise plans');
      setLoading(false);
    }
  };

  const handleDelete = async (planId: string) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;

    try {
      const response = await fetch(`http://localhost:3000/api/exercise-plans/${planId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete exercise plan');
      }

      setExercisePlans((prevPlans) => prevPlans.filter(plan => plan._id !== planId));
    } catch (error) {
      console.error('Error deleting exercise plans:', error);
      alert('Failed to delete exercise plan');
    }
  };

  useEffect(() => {
    getExercisePlans();
  }, []);

  if (loading) return <div className="loading-state">Loading plans...</div>;
  if (error) return <div className="error-state">{error}</div>;

  return (
    <div className='homebanner3-container'>
      <h1 className='head1-workouts'>Your Workout Plans</h1>

      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
          1440: { slidesPerView: 4, spaceBetween: 40 },
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div
            className='swiper-slide'
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=1000)`,
            }}
            onClick={() => {
              navigate(`/workouts/customWorkout`);
            }}
          >
            <div className="action-buttons">
              <div className="icon-btn edit">
                <AddIcon />
              </div>
            </div>
            <div className='swiper-slide-content'>
              <h2>Create New Plan</h2>
            </div>
          </div>
        </SwiperSlide>

        {exercisePlans.map((plan, index) => (
          <SwiperSlide key={index}>
            <div
              className='swiper-slide'
              style={{
                backgroundImage: `url(https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1000)`,
              }}
              onClick={() => {
                navigate(`/exercise-plans/${plan._id}`);
              }}
            >
              <div className="action-buttons">
                <button
                  className='icon-btn edit'
                  title="Edit Plan"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/workouts/customWorkout/${plan._id}`);
                  }}
                >
                  <EditIcon />
                </button>
                <button
                  className='icon-btn delete'
                  title="Delete Plan"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(plan._id);
                  }}
                >
                  <DeleteIcon />
                </button>
              </div>
              <div className='swiper-slide-content'>
                <h2>{plan.name}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeBanner3;
