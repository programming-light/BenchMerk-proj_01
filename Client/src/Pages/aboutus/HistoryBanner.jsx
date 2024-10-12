import LazyImage from '@/component/LazyLoader/LazyImage';
import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';

const HistoryBanner = () => {
    const date = new Date()
    return (
        <div className='myContainer flex flex-col justify-center lg:flex-row items-center aos  gap-8'>
            <div data-aos="fade-right" className='w-full overflow-hidden group min-h-[500px] flex rounded-md items-center justify-center relative'>
                <LazyImage src='https://i.ibb.co/hBk4Fyk/image.png' className='w-full group-hover:scale-110 rounded-md transition-all h-full duration-300' />

                <div className='bg-primary z-10 p-10 absolute  text-fourth text-center'>
                    <h1 className='text-5xl font-bold border-y border-fourth py-2 mb-4'>{date?.getFullYear() - 2008}</h1>
                    <p className=' font-medium text-center  tracking-wider'>YEAR OF <br />  EXPERIENCE</p>
                </div>
            </div>
            <div>
                <div data-aos="fade-left" className="w-full space-y-4">
                    <p className='text-secondary-foreground'><b className='text-thardary'>♦️</b> OUR HISTORY</p>
                    <h1 className="text-2xl md:text-5xl font-bold">Our Journey to Become America’s Largest Contractor.
                    </h1>
                    <p>From humble roots to shaping the future of construction, learn more about PCL’s history of proven performance and innovation by visiting our interactive timeline. Morbi vel ex rhoncus purus tincidunt finibus. Aliquam in neque nibh. Aenean non nisi ac urna .</p>

                    <button onClick={() => scrollTo(0, 450)} className="btn-primary border-none group flex justify-between items-center gap-4">Learn More <span className="p-2 bg-primary "><BsArrowRight className="-rotate-45 group-last:group-hover:rotate-0 duration-500 group-last:group-hover:animate-pulse" size={20} /></span></button>

                </div>
            </div>


















        </div>
    );
};

export default HistoryBanner;