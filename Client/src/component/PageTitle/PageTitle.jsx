import React from 'react';

const PageTitle = ({subTitle, title}) => {
    return (
       <div className='aos'>

       <div data-aos="fade-up" ata-aos-anchor-placement="top-center"  className='text-center font-semibold my-5 '>
            <h1 className='text-lg md:text-xl text-secondary-foreground'><b className='text-thardary'>♦️</b> {subTitle} <b className='text-thardary'>♦️</b></h1>
            <h1 className='text-2xl md:text-4xl font-bold'>{title}</h1>

        </div>
       </div>
    );
};

export default PageTitle;