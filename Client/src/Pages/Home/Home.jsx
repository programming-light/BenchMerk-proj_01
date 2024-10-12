import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import WhatWeOffer from './WhatWeOffer'
import Works from './Works'
import Banner from './Banner'
import ParallaxBanner from './ParallaxBanner'
import AboutUsSection from './AboutUsSection'
import ProjectsCountUp from '../../component/ProjectsCountUp/ProjectsCountUp'
import Hr from '../../component/HR/Hr'


const Home = () => {
  return (
    <div>
      <HeroSection />

      <div className='mt-80 md:mt-0'>
        <Banner />
      </div>
      <Services />
      <AboutUsSection />
      <div className='myContainer my-20'>
        <Hr />
        <ProjectsCountUp />
        <Hr />
      </div>
      <WhatWeOffer />
      <ParallaxBanner />
      <Works />

    </div>
  )
}

export default Home