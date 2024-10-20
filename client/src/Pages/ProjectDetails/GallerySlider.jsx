import React, { useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Autoplay, Navigation } from 'swiper/modules';
import style from './GallerySlider.module.css'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { ConvertToImgLink } from '@/utility/ConvertToLink';
import LazyImage from '@/component/LazyLoader/LazyImage';

const GallerySlider = ({ images, outsideStyle, insideStyle }) => {
    const sliderRef = useRef(null);

    const handlePre = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev()
    }, []);

    const hendleNext = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slideNext()
    }, [])
    return (
        <div className={`myContainer rounded-md overflow-hidden my-10 `}>
            <Swiper
                ref={sliderRef}
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                pagination={{
                    clickable: true,

                }}
                speed={1200}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                modules={[Autoplay, Navigation]}
                className={outsideStyle}
            >
                {images && images.map(img =>
                    <SwiperSlide key={img}>
                        <div className="h-[70vh]">


                            <LazyImage src={ConvertToImgLink(img)} alt="benchmark bconsbd - gallary sliders" className={`h-full w-full object-cover ${insideStyle}`} />
                        </div>
                    </SwiperSlide>
                )}

            </Swiper>
        </div>
    )
}

export default GallerySlider