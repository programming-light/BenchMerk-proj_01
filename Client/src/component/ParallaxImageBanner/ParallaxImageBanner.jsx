import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';
import LazyImage from '../LazyLoader/LazyImage';

const ParallaxImageBanner = ({ bgImage, title, OverlyImgStyle, subTitle, btnLink, btnText, height, tStyle, subStyle, btnStyle, ssTitle, ssStyle, isHome, overlyImg }) => {
    return (
        <div className='aos bg-primary'>
            <Parallax lazy strength={600} bgImage={bgImage} bgImageAlt={"benchmark bconsbd - construction" + bgImage}>
                {!isHome && <LazyImage src={overlyImg || 'https://i.ibb.co/f2pTscR/ptt1-1.webp'} loading='lazy' alt={"benchmark bconsbd - construction" + overlyImg} className={`absolute -right-52 -top-5 -rotate-12 ${OverlyImgStyle}`} />}
                <div className={` py-5 flex justify-center items-center relative ${height || "h-[40vh]"}`}>
                    <div className="max-w-[900px] px-3 mx-auto  text-center py-6 ">
                        {ssTitle && <p data-aos="zoom-out-up" className={`text-muted text-xs text-nowrap md:text-base ${ssStyle}`}>{ssTitle}</p>}

                        <p data-aos="fade-up" ata-aos-anchor-placement="top-center" className={`text-2xl md:text-5xl font-bold md:text-nowrap uppercase  mb-8 text-white ${tStyle}`}>{title}</p>
                        {subTitle && <p data-aos="fade-down" ata-aos-anchor-placement="top-center" data-aos-delay="200" className={`text-muted mb-10 ${subStyle}`}>{subTitle}</p>}
                        {btnText && <Link data-aos="fade-down" ata-aos-anchor-placement="top-center" data-aos-delay="300" to={btnLink || ""} className={`rounded-md text-nowrap font-semibold bg-thardary px-10 py-3 text-fourth text-center hover:bg-primary hover:border-2 border-thardary transition-all duration-200 text-xl ${btnStyle}`}>{btnText}</Link>}
                    </div>

                </div>
            </Parallax>

        </div>
    );
};

export default ParallaxImageBanner;