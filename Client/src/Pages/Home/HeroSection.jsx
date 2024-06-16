import  {useState} from 'react'
import './home.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// Import Swiper styles
import 'swiper/css';

// import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay,  Navigation } from 'swiper/modules';
import Carousel from '../../component/Carusel/HeroCarusel';


export const HeroSection = () => {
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
  


  const onChange = () =>{
    if(window.scrollY >= 90){
        setScroll(true)
    }else{
        setScroll(false)
    }
  }
  window.addEventListener("scroll", onChange)
  
  
  return (
   
    <div >
        
        
        <div className='relative top-12 h-[500px] md:h-screen'>
          {/*--------------- Forward Arrow --------------*/}
      <Carousel/>
    </div>
        
    </div>
  )
}
