import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import Info from './Info'
import ServiceDetails from '../ServiceDetails'
import Works from './Works'
import Client from './Client'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Services />
        <Info />        
        <Works />
        <Info />   
        <Client/>  
         
    </div>
  )
}

export default Home