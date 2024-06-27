import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import WhatWeOffer from './WhatWeOffer'
import Works from './Works'
import Client from './Client'
import Banner from './Banner'
import ParallaxBanner from './ParallaxBanner'
import AboutUsSection from './AboutUsSection'
import ProjectsCountUp from '../../component/ProjectsCountUp/ProjectsCountUp'
import Hr from '../../component/HR/Hr'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Banner />
        <Services />
        <AboutUsSection/>
        <div className='myContainer my-20'>
        <Hr/>
        <ProjectsCountUp/>
        <Hr/>
        </div>
        <WhatWeOffer />  
        <ParallaxBanner />      
        <Works />        
        <Client/>  
         
    </div>
  )
}

export default Home