import React, { useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Autoplay, Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import style from './Works.module.css';
import projects from "../../../public/projects.json"
import LazyImage from '@/component/LazyLoader/LazyImage';
const Works = ({ relatedProjects, title }) => {
  const sliderRef = useRef(null);
  const [slides, setSlides] = React.useState([])
  const handlePre = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);
  const featuredProjects = projects?.filter(project => project?.isFeatured) || []

  // const slides = [
  //   {
  //    _id: "1",
  //    thumbnail: 'https://i.ibb.co/BTP7tC8/2LAPVyjA.jpg',
  //    project_name: 'Sonrgaon 1',
  //   },
  //   {
  //    _id: "2",
  //     thumbnail: 'https://i.ibb.co/Qdr44Mx/E2-BHrCA.jpg',
  //     project_name: 'Sonrgaon 2',
  //   },
  //   {
  //    _id: "3",
  //     thumbnail: 'https://i.ibb.co/x3JVMYX/8MGWpEi9.jpg',
  //     project_name: 'Duplex CUMILLA',
  //   },
  //   {
  //    _id: "4",
  //     thumbnail: 'https://i.ibb.co/bJtH8WT/7kmZPp-w.jpg',
  //     project_name: 'Duplex Borguna',
  //   },
  //   {
  //    _id: "5",
  //     thumbnail: 'https://i.ibb.co/56hhVcK/R0GLI7fA.jpg',
  //     project_name: 'G JUS',
  //   },
  //   {
  //    _id: "6",
  //     thumbnail: 'https://i.ibb.co/80593yy/wpHnmyhw.jpg',
  //     project_name: 'Segufta Bridge view 2',
  //   },
  //   {
  //    _id: "7",
  //     thumbnail: 'https://i.ibb.co/GdzkYFb/lFCLkNWw.jpg',
  //     project_name: 'Segufta Bridge',
  //   },
  //   {
  //    _id: "8",
  //     thumbnail: 'https://i.ibb.co/ZBpHtzs/cM1a12bA.jpg',
  //     project_name: 'Sheild Gate',
  //   },
  //   {
  //    _id: "9",
  //     thumbnail: 'https://i.ibb.co/BPT1fyh/lZyek-Vg.jpg',
  //     project_name: 'D2',
  //   },

  // ];

  React.useEffect(() => {
    if (relatedProjects?.length > 0) {
      setSlides(relatedProjects)
    } else if (featuredProjects?.length > 0 && !title) {
      setSlides(featuredProjects)
    } else {
      setSlides(relatedProjects)
    }
  }, [])
  return (
    <div className='max-w-[1170px] bg-green-700/10 py-20 mx-auto px-2 md:px-10 rounded-md overflow-hidden aos'>
      <div className='flex justify-between mb-10 items-center md:px-10 aos'>
        <p data-aos="zoom-in-right" className='text-primary md:text-2xl text-lg font-semibold'> {title ? title : "FEATURED WORK"}</p>

        <div data-aos="zoom-in-up" className='flex gap-5 text-primary '>
          <button onClick={handlePre} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'>
            <IoIosArrowBack />
          </button>
          <button onClick={handleNext} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'>
            <IoIosArrowForward />
          </button>
        </div>
      </div>
      <div data-aos="fade-left">
        <Swiper
          ref={sliderRef}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{
            clickable: true,
          }}
          speed={800}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Navigation]}
          className={style.swiper}
          breakpoints={{
            440: {
              slidesPerView: 1,
              spaceBetween: 0,
            },
            568: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}  >
              <Link to={`../projects/${slide?._id}`} className='block rounded-md shadow-md p-1 bg-fourth card w-full lg:w-[250px] h-[250px] relative overflow-hidden group transition duration-300'>
                <div className='absolute top-0 left-0 h-full w-full'>
                  <LazyImage src={slide.thumbnail} alt='' srcSet='' className='h-full w-full object-cover group-hover:scale-110 transition duration-300' />
                  <div className='absolute top-0 left-0 h-full w-full flex items-center justify-center bg-secondary/40 text-fourth text-xl'>
                    <h4 className="w-[90%] mx-auto text-center">{slide.project_name}</h4>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
        <p>{slides?.length < 1 && `There is no ${title ? title : "FEATURED WORK"} Data !!!`}</p>
      </div>
    </div>
  );
};

export default Works;
