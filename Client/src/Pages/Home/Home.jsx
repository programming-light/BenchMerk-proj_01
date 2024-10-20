import React, { lazy, Suspense } from 'react'
const Services = lazy(() => import('./Services'))
const WhatWeOffer = lazy(() => import('./WhatWeOffer'))
const Works = lazy(() => import('./Works'))
const Banner = lazy(() => import('./Banner'))
const ParallaxBanner = lazy(() => import('./ParallaxBanner'))
const AboutUsSection = lazy(() => import('./AboutUsSection'))
const ProjectsCountUp = lazy(() => import('../../component/ProjectsCountUp/ProjectsCountUp'))
const HeroSection = lazy(() => import('./HeroSection'))
import Hr from '../../component/HR/Hr'
import Loading from '@/component/Loading/Loading'


const Home = () => {
  return (<div>
    <Suspense fallback={<Loading />}>   <HeroSection /></Suspense>

    <div className='mt-80 md:mt-0'>

      <Suspense fallback={<Loading />}>  <Banner /></Suspense>
    </div>
    <Suspense fallback={<Loading />}>  <Services /></Suspense>
    <Suspense fallback={<Loading />}>  <AboutUsSection /></Suspense>


    <div className='myContainer my-20'>
      <Hr />
      <Suspense fallback={<Loading />}><ProjectsCountUp /></Suspense>

      <Hr />
    </div>
    <Suspense fallback={<Loading />}> <WhatWeOffer /></Suspense>
    <Suspense fallback={<Loading />}><ParallaxBanner /></Suspense>
    <Suspense fallback={<Loading />}><Works /></Suspense>




  </div>)
}

export default Home