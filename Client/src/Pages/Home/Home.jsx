import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import Info from './Info'
import ServiceDetails from '../ServiceDetails'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Services />
        <Info />        
    </div>
  )
}

export default Home