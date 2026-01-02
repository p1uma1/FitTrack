import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import './HomeBanner2.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Import required modules
import { Pagination, Autoplay } from 'swiper/modules';

const HomeBanner2 = () => {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState<any[]>([]);

  const getWorkouts = async () => {
    let data: any[] = [
      {
        type: 'Chest',
        imageUrl: 'https://cdn.icon-icons.com/icons2/2354/PNG/512/chest_male_icon_143248.png'
      },
      {
        type: 'Back',
        imageUrl: 'https://static.thenounproject.com/png/1861021-200.png'
      },
      {
        type: 'Legs',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/4760/4760589.png'
      },
      {
        type: 'Arms',
        imageUrl: 'https://png.pngtree.com/png-vector/20230407/ourmid/pngtree-arm-line-icon-vector-png-image_6682713.png'
      },
      {
        type: 'Shoulders',
        imageUrl: 'https://static.thenounproject.com/png/3826963-200.png'
      },
      {
        type: 'Abs',
        imageUrl: 'https://media.istockphoto.com/id/858902142/vector/muscular-male-torso-icon.jpg?s=612x612&w=0&k=20&c=nYne7thqGNy9DfYr8yfZ8lqzGWNEILCYkrS0oJnUNbc='
      }
    ];
    setWorkouts(data);
  };

  useEffect(() => {
    getWorkouts();
  }, []);

  return (
    <div className='home-banner-2-container'>
      <h1 className='head1-workouts'>Explore Workouts</h1>

      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {workouts.map((item: any, index: number) => (
          <SwiperSlide key={index}>
            <div
              className='swiper-slide-card'
              onClick={() => {
                navigate(`/workouts/${item.type}`);
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.type}
                className='workout-icon'
              />
              <div className='card-title'>
                {item.type}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeBanner2;
