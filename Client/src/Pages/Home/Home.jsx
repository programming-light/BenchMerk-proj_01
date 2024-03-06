import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import Info from './Info'
import ServiceDetails from '../ServiceDetails'
import Works from './Works'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Services />
        <Info />        
        <Works />
    </div>
  )
}

export default Home