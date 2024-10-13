import { useState } from 'react'
import Carousel from '@/component/Carusel/HeroCarusel';
import 'swiper/css';


const HeroSection = () => {
  const [scroll, setScroll] = useState(false)

  const onChange = () => {
    if (window.scrollY >= 90) {
      setScroll(true)
    } else {
      setScroll(false)
    }
  }
  window.addEventListener("scroll", onChange)


  return (
    <div >
      <div className='relative top-12 h-[500px] md:h-screen'>
        <Carousel />
      </div>

    </div>
  )
}


export default HeroSection