import React, { useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Autoplay, Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import style from './Works.module.css';

const Works = () => {
  const sliderRef = useRef(null);

  const handlePre = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  const slides = [
    {
      imageUrl: 'https://uc5dd24136eff4c1214c3b038ce1.previews.dropboxusercontent.com/p/thumb/ACMbz3Ed79u8F7QxSgxn3OdSDsG0ETcllFvkxB8Vz0U60N53iqDcb0Y4LFi1I7Z4noQuhkWp7WF3A_63SXD-9Cf5QGX_9Ia9NIogac14GMYu9szjwXWVXoKZHkg83PkrNkEDaLk4Jo5AeHyaCsVW2CpcTKGNEZf5-A7LiffT-Cd4OwBfgs_V5SMmx50j5sKzMBS0qgltxtrsmAfb6H4ebXlI2AOSOun0VyOb_lvX0Fc80GFTzEsT2HZynsV7cQ004u6fjN44QlfRu-JmeUDz1pAXykqRmBbdlFS-fCl-7pgeOvs5CmAM3pZ9YmW1VzLCWwzfsh_ZhcMC3eqHKPksQSXdA5i1_AxaMP7wTGaNae6NCGMLQJv4DDEs8OFBtbsrOg801yfrP9PAZploa8TGVdJU/p.jpeg',
      title: 'Sonrgaon 1',
    },
    {
      imageUrl: 'https://uc558003dde67336fa2f4a3a5be1.previews.dropboxusercontent.com/p/thumb/ACN7BKlurqZ0HhjBJQt38G1UGO6qr0TZzfXtNGmaO6_M7eZ6-JB1glE8Y1eFq9ycWoW43WLqUlLjoe5rkmsWH8BiPmZRB_sbnE2GcTx_W4CbJgaMaaEfDbpgsuvM45VYfAQOkd1dCjYtKLchV8ybLpXmEyBVFS_CUiv2mRfTi9ScJ3FXNKAhTE1qk3PZc9nz2B5L3tKgXqbJKB9U3Bts4H25PBE7DQ_-fpD91ldwf59Si31wDPtAfh-TmFMdYk47Wx9YdNBnion-oZiBWKj6mFmP8vQLf3TY8YJPE5KWQrEGhrO1swX3_pdsL3aJvq0trY1yTGL-mpov7wSsl6ENRdKNnMosux2NToVnOgF2tRS-wRYwsk2W0hkDzKUw9FQ7IgZeJrHj5tHFu8DGvuM4QqKR/p.jpeg',
      title: 'Sonrgaon 2',
    },
    {
      imageUrl: 'https://uc1a9f7a1873e125e08faeb21bbe.previews.dropboxusercontent.com/p/thumb/ACNjL49pSO2eJ9_wlvcYHdagUu6tgumtklrYUFuT84ndNQWGwnch3OLkMpkvzrcOwTyqdL5kqrRbqEu6IhNmfkQq4aiwcK-NnCRpmo_SRsTgsEEOZeJgWdeuqSlHwYJ8t1Eu2hRw-OlLwMwXCjwmkr2y1lGIxF938ginln-kUQZmPXaKHSQPX_MLFuJ-wOcepBV5RmDm3ve0luDteRTY-lSN31s1fji3nBVLPKU5HzHhlF__uxIP5_sUCEiS_dR7mlOLApCvlm1puU4DhSLjmp1FA2Etpo5vJZIaBAQV96Of2lnv58FG5zvCcsdoNTFH3F8MJ39yYy7y6uzNVHQYKPe8/p.jpeg',
      title: 'Duplex CUMILLA',
    },
    {
      imageUrl: 'https://uc78e4105e3bdd59fe12bc9487eb.previews.dropboxusercontent.com/p/thumb/ACO8y89uadEw4golfmjyf41I5xNtMjsudtDS1pnMn4_HSf80WrOlJBGYycxDzdW85BEnu2hRt1i15N6W857Rsa-2X-JDJbmkx6dH_OuqGkHGNJpdPj2NuyU2LYQI9CElaT28QiXdq-ZvXl_7aQK9EF3g3TEd3KHhFQB74JxVhi5i_z6L2WabpndoSPIXKq6tGgpie7vcbARFJqDJmm4cd1F2EUAeWtmYWNMh233i-bh9ybyElpAZ74drwZdbqDRAA9LzsHpJxhmAOe9CnhZi1N03BmWWNR8ox5DyZJ6gsdZpBNphvyjsucuQqXyMcItHb3kPY1FSCvA-7aDhrA51au5j/p.jpeg',
      title: 'Duplex Borguna',
    },
    {
      imageUrl: 'https://uc90b92d9d9bf53c82fdb8f85995.previews.dropboxusercontent.com/p/thumb/ACOM_ZClravgPFfuTD70AbeO-uGpiVOV7fDbzd4t20ThHCL_pvTqlnL_9UUKiPE_CDge6dMtP8I_UJvrcFfYxGc-aWoV6-Hvyi5Ao7IjwV8TJ21zSMq9NV9iXudr9ZPUlZdplHmdW94Cx_qE5EK7qyYBTl55s-nB0vSuvypVl4uPfT_-B-S1tpIG_iALRU0mHjgttY0ONxLmU_nFimyGrmpUAdPi-ZhrFyR7uqG-1bNf5yjBS93DgNTXYK1CYwMLCxrHXHkeDvjnVnkMrwNVyKNcLoTAtHdpredSvQvfC1b2P9kIbGN7znZgl5-1qKv-PATlB8dHQ63JYrBof9g3O6Bz/p.jpeg',
      title: 'G JUS',
    },
    {
      imageUrl: 'https://ucf6faddb69fd5aca1bf0e1de7aa.previews.dropboxusercontent.com/p/thumb/ACPt4axz66e0m659umH1l1ozDlz2FfXwM1wPgu1nT2aHK2f8ijryd8HLMXVjL6_YLZczJrqILPHUHuNqq0MkoGqLaFYFSmv6Vgby60fvaBWJQfkUWshVTNAjfHSZIDfkvWQGCPAKXQTWVxsvmZvxSRB6ZK4pibiemhXBBBraY_R8nxBJvfS4AEl5PfXBkTTkP8ch2FkKmmETFjacKX5oanP8zFppLt2T7v3ywh-ZXWiSguC9yK1-pGj5_sGuFeELvlO7Hm7BrC8IzZgKsmoXYfzPD_Opgyu8nc7URgVznUJzymEHvQvlXK_YMTig3bxeQqI4Zir610GIjtnV8TbcenG-/p.jpeg',
      title: 'Segufta Bridge',
    },
    {
      imageUrl: 'https://uc5683eb75bfaecda7c04b44a597.previews.dropboxusercontent.com/p/thumb/ACM_aGYYi7ljSsCWCT4sELuVNKir_MhXhkZ-SXBd4sI-bMa_EupfExlwWXE-ybh-xnQ9ktLMZDdPlCAwLDLUc3J-UqU9jl261N9oFVU53mPcYDhc3lCuNwLef52FebJqd1AcX5J3lwuUSYygEvIk0gY85d4-6UPcd68ZFR81EVzsHgtJMZ4O_fPmCPwoDINzRDTrjOQwCF5NWOHb_dT6BjSRR47CCet5O1EwIyZF8k0pb9wyhdXEpCnyV5f-LWEB2bDKlJhhEq9tBvINcLepnEO23AfJk1OckcFOwRPVoQHNS4eq255Vn7GJK4Xke9326R2bRuGdxlKuvDVZ56fBP-lV/p.jpeg',
      title: 'Sheild Gate',
    },
    {
      imageUrl: 'https://ucb01a688baf880e49f43f9e24fd.previews.dropboxusercontent.com/p/thumb/ACNThV4Z08x0mn7dIrSmS4j3Jn3YmxJn1rz6R_5QBfNAGRnCQsJXeUCb9rXWsvgTApaB_dLApI_bFKnxT63KW4QMVkYsObwAr7WH7-NaFJ9AbaQc-ayJfvnnL5NRiCq63D7xiFkKIEwT4XkGfsjX-UD3C5xVuynm75Q_9TJW5FI_LUkl8eYXrzImLSYoPBzFEdgG8z2oVBkJc4jHAi5ZCyzTWkS7jF12zQkE7uDTRva9OBOTvkqluV5aA0Stg_z8uik4Nx2tuQhbio-1tuRG16NDZXXl8B_OujwWNBYfuHvgcdvvKAz3z02TPDSvMbQNvHZd9g3YXD-rqFD6gXp9zYmHf2EfoKhR8RXvGD0GI3EsYwk2HCn37fFnIaZWoq3GBbruZdjSEiSKhP3r5wFXeO4p/p.jpeg',
      title: 'D2',
    },
  
  ];

  return (
  <div className='max-w-[1170px] bg-green-700/10 py-20 mx-auto px-2 md:px-10 rounded-md'>
      <div className='flex justify-between mb-10 items-center md:px-10'>
        <p className='text-primary md:text-2xl text-lg font-semibold'>FEATURED WORK</p>

        <div className='flex gap-5 text-primary '>
          <button onClick={handlePre} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'>
            <IoIosArrowBack />
          </button>
          <button onClick={handleNext} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'>
            <IoIosArrowForward />
          </button>
        </div>
      </div>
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
            <Link to={`/projects/ads`} className='block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group'>
              <div className='absolute top-0 left-0 h-full w-full'>
                <img src={slide.imageUrl} alt='' srcSet='' className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
                <div className='absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl'>{slide.title}</div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Works;
