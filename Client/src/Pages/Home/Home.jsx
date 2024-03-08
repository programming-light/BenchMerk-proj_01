import React from 'react'
import { HeroSection } from './HeroSection'
import Services from './Services'
import Info from './Info'
import ServiceDetails from '../ServiceDetails'
import Client from './Client'


const Home = () => {
  return (
    <div>
        <HeroSection />
        <Services />
        <Info />   
        <Client/>  
         
    </div>
  )
}

export default Home