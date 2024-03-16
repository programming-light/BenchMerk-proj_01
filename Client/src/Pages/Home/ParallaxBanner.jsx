import React from 'react'
import { Parallax } from 'react-parallax'


const ParallaxBanner = () => {
  return (
    <div className='py-10'>
        <Parallax strength={600} bgImage='https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/statement-construction-site-demo2.jpg'>
        <div className="content h-[30vh] relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className='text-xl md:text-3xl uppercase mb-8 text-white'>FROM IDEA, PLAN TO FINAL SOLUTION</p>
            <a href="/contact" className='inline rounded-md text-nowrap bg-slate-600 px-10 py-3 text-white text-center font-light text-xl'>Buy Costrusto</a>            
            </div>
            
        </div>
        </Parallax>

    </div>
  )
}

export default ParallaxBanner