import React, { useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Autoplay, Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import style from './Works.module.css';
import LazyImage from '@/component/LazyLoader/LazyImage';
import { useGetAllProjectsQuery } from '@/redux/features/addProject/addProjectApi';
import Loading from '@/component/Loading/Loading';
import { ConvertToImgLink } from '@/utility/ConvertToLink';

const Works = ({ relatedProjects, title }) => {
  const { data, isLoading } = useGetAllProjectsQuery('', { skip: Array.isArray(relatedProjects) });
  const [slides, setSlides] = React.useState([]);
  const sliderRef = useRef(null);

  const handlePre = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  // Set slides based on relatedProjects or data
  React.useEffect(() => {
    if (relatedProjects?.length > 0) {
      setSlides(relatedProjects);
    } else if (data?.data?.length > 0 && !isLoading) {
      const featured = data.data.filter(project => (project?.settings?.isFeatured || project?.isFeatured)) || [];
      setSlides(featured);
    }
  }, [relatedProjects, data, isLoading]);

  if (isLoading) return <Loading />;

  return (
    <div className='max-w-[1170px] bg-green-700/10 py-20 mx-auto px-2 md:px-10 rounded-md overflow-hidden aos'>
      <div className='flex justify-between mb-10 items-center md:px-10 aos'>
        <p data-aos="zoom-in-right" className='text-primary md:text-2xl text-lg font-semibold'>
          {title ? title : "FEATURED WORK"}
        </p>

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
            <SwiperSlide key={index}>
              <Link to={`../projects/${slide?._id}`} className='block rounded-md shadow-md p-1 bg-fourth card w-full lg:w-[250px] h-[250px] relative overflow-hidden group transition duration-300'>
                <div className='absolute top-0 left-0  w-full'>
                  <LazyImage src={ConvertToImgLink(slide?.thumbnail)} alt="benchmark bconsbd - thumbnail" className=' h-[250px] inset-0 w-full object-cover group-hover:scale-110 transition duration-300' />
                  <div className='absolute top-0 left-0 h-full w-full flex items-center justify-center bg-secondary/40 text-fourth text-xl'>
                    <h4 className="w-[90%] mx-auto text-center" title={slide.project_name}>{slide?.project_name?.length > 20 ? slide.project_name?.slice(0, 20) + '...' : slide.project_name}</h4>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
          {slides?.length === 0 && 'There is No Data !!!'}
        </Swiper>
      </div>
    </div >
  );
};

export default Works;
