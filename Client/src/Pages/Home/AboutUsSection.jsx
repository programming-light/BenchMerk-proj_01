import React from 'react';
import { Parallax } from 'react-parallax';
import { Link } from 'react-router-dom';

const AboutUsSection = () => {
    return (
        <div>
         <div className='py-10'>
        <Parallax strength={600} bgImage='https://i.ibb.co/8NcK4Fh/aboutUs.jpg'>
        <div className="content min-h-96 flex justify-center items-center relative text-fourth space-y-3">
            <div className="max-w-4xl text-center">
            <p className='text-xl md:text-3xl uppercase mb-8 '>About Us</p>
            <p>BMCl, a leading construction firm, excels in delivering top-notch projects with a focus on quality and innovation. Renowned for its commitment to excellence, BMCl consistently sets industry benchmarks in construction services.</p>
            <Link to="/aboutUs" className=' inline-block rounded-md text-nowrap bg-secondary-foreground mt-5 px-10 py-3  text-center font-light text-xl'>Learn More</Link>            
            </div>
            
        </div>
        </Parallax>

    </div>    
        </div>
    );
};

export default AboutUsSection;