import React from 'react'
import { Parallax } from 'react-parallax'
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner'


const ParallaxBanner = () => {
  return (
    <div className='py-10'>
      <ParallaxImageBanner isHome={true} bgImage={'https://i.ibb.co/1RPF7Ry/ideatoplan.webp'} title={"FROM IDEA, PLAN TO FINAL SOLUTION"} btnLink={"/contact"} btnText={"Buy Construct"} />

    </div>
  )
}

export default ParallaxBanner