import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import WhatWeOffer from './WhatWeOffer'
import ServiceDetails from '../ServiceDetails'
import Works from './Works'
import Client from './Client'
import Banner from './Banner'
import ParallaxBanner from './ParallaxBanner'
import AboutUsSection from './AboutUsSection'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Banner />
        <Services />
        <AboutUsSection/>
        <WhatWeOffer />  
        <ParallaxBanner />      
        <Works />        
        <Client/>  
         
    </div>
  )
}

export default Home