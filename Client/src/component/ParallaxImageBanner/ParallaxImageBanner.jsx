import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';

const ParallaxImageBanner = ({bgImage ,title, subTitle, btnLink , btnText , height, tStyle, subStyle, btnStyle, ssTitle}) => {
    return (
        <div className='py-10'>
        <Parallax strength={600} bgImage={bgImage}>
        <div className={`content  relative ${height || "h-[40vh]"}`}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            {ssTitle  &&  <p className={`text-muted ${subStyle}`}>{ssTitle}</p>}

            <p className={`text-xl md:text-3xl font-bold uppercase mb-8 text-white ${tStyle}`}>{title}</p>
            {subTitle  &&  <p className={`text-muted mb-10 ${subStyle}`}>{subTitle}</p>}
{btnText &&<Link href={btnLink || ""} className={`rounded-sm text-nowrap font-semibold bg-thardary px-10 py-3 text-fourth text-center  text-xl ${btnStyle}`}>{btnText}</Link>             }
            </div>
            
        </div>
        </Parallax>

    </div>
    );
};

export default ParallaxImageBanner;