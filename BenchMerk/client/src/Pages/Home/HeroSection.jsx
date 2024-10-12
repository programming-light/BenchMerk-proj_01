import { lazy, useState } from 'react'
import 'swiper/css';

const Carousel = lazy(() => import('@/component/Carusel/HeroCarusel'));


const HeroSection = () => {
  const [scroll, setScroll] = useState(false)

  const constructionCarousel = [
    {
      img: "https://i.ibb.co/RgcmJMX/qHoZ5kzJ.jpg",
      title: "Skyline Heights",
      des: "Luxury high-rise condominiums with breathtaking views."
    },
    {
      img: "https://i.ibb.co/tJ9SGhK/FFpasi-5.jpg",
      title: "Urban Oasis Plaza",
      des: "A commercial complex blending modern design with green spaces."
    },
    {
      img: "https://i.ibb.co/dsvYXQd/Oy5gQQ1d.jpg",
      title: "Steel Symphony Bridge",
      des: "Engineering marvel connecting communities with strength and style."
    },

  ];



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