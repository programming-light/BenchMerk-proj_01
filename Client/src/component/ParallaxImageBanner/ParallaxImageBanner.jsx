import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';

const ParallaxImageBanner = ({bgImage ,title, OverlyImgStyle, subTitle, btnLink , btnText , height, tStyle, subStyle, btnStyle, ssTitle,ssStyle, isHome, overlyImg}) => {
    return (
        <div className='py-10 '>
        <Parallax strength={600} bgImage={bgImage}>
       {!isHome && <img src={overlyImg || 'https://i.ibb.co/f2pTscR/ptt1-1.webp'} className={`absolute -right-52 -top-5 -rotate-12 ${OverlyImgStyle}`}/>} 
        <div className={`content  relative ${height || "h-[40vh]"}`}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            {ssTitle  &&  <p className={`text-muted text-xs text-nowrap md:text-base ${ssStyle}`}>{ssTitle}</p>}

            <p className={`text-2xl md:text-5xl font-bold text-nowrap uppercase  mb-8 text-white ${tStyle}`}>{title}</p>
            {subTitle  &&  <p className={`text-muted mb-10 ${subStyle}`}>{subTitle}</p>}
{btnText &&<Link to={btnLink || ""} className={`rounded-sm text-nowrap font-semibold bg-thardary px-10 py-3 text-fourth text-center  text-xl ${btnStyle}`}>{btnText}</Link>             }
            </div>
            
        </div>
        </Parallax>

    </div>
    );
};

export default ParallaxImageBanner;