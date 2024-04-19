import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';

const ParallaxImageBanner = ({bgImage ,title, OverlyImgStyle, subTitle, btnLink , btnText , height, tStyle, subStyle, btnStyle, ssTitle,ssStyle, isHome, overlyImg}) => {
    return (
        <div className='py-10 '>
        <Parallax strength={600} bgImage={bgImage}>
       {!isHome && <img src={overlyImg || 'https://i.ibb.co/f2pTscR/ptt1-1.webp'} loading='lazy' className={`absolute -right-52 -top-5 -rotate-12 ${OverlyImgStyle}`}/>} 
        <div className={` py-5 flex justify-center items-center
         relative ${height || "h-[40vh]"}`}>
            <div className="max-w-[900px] px-3 mx-auto  text-center py-6">
            {ssTitle  &&  <p className={`text-muted text-xs text-nowrap md:text-base ${ssStyle}`}>{ssTitle}</p>}

            <p className={`text-2xl md:text-5xl font-bold md:text-nowrap uppercase  mb-8 text-white ${tStyle}`}>{title}</p>
            {subTitle  &&  <p className={`text-muted mb-10 ${subStyle}`}>{subTitle}</p>}
{btnText &&<Link to={btnLink || ""} className={`rounded-md text-nowrap font-semibold bg-thardary px-10 py-3 text-fourth text-center hover:bg-primary hover:border-2 border-thardary transition-all duration-200 text-xl ${btnStyle}`}>{btnText}</Link>             }
            </div>
            
        </div>
        </Parallax>

    </div>
    );
};

export default ParallaxImageBanner;