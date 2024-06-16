import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';

const AboutUsSection = () => {
    return (
        <div>
         <div className='py-10'>
            <ParallaxImageBanner isHome={true} bgImage={'https://i.ibb.co/8NcK4Fh/aboutUs.jpg'} height={"h-[500px] md:h-96"} title={"About Us"} subTitle={"BMCl, a leading construction firm, excels in delivering top-notch projects with a focus on quality and innovation. Renowned for its commitment to excellence, BMCl consistently sets industry benchmarks in construction services."} btnText={"Learn More..."}btnLink={"/aboutus"}/>
    </div>    
        </div>
    );
};

export default AboutUsSection;