import LazyImage from '@/component/LazyLoader/LazyImage';
import React from 'react'
import { LiaHandPointRight } from "react-icons/lia";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const servicesData = [
  {
    name: "Architectural",
    title: "Architectural Excellence Redefined",
    image: "https://www.teamshane.com/wp-content/uploads/2021/08/home-design-hamilton-and-GTA-1024x884.jpg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "architectural",
  },
  {
    name: "Interior Design",
    title: "Architectural Excellence Redefined",
    image: "https://jumanji.livspace-cdn.com/magazine/wp-content/uploads/sites/3/2020/07/28034652/Contemporary-Interior-Design-Not-Style.jpg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "interior-design",
  },
  // {
  //   name: "Interior Design",
  //   image: "https://jumanji.livspace-cdn.com/magazine/wp-content/uploads/sites/3/2020/07/28034652/Contemporary-Interior-Design-Not-Style.jpg",
  //   title: "Transforming Spaces: Inspired Interior Design Solutions.",
  //   link: "/interior-design",
  // },
  {
    name: "Structural Design",
    title: "Building Your Vision Strong.",
    image: "https://jacobengineers.in/wp-content/uploads/structural-engineering-900px.jpg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "structural-design"
  }
]
const Services = () => {
  return (
    <section className='relative -top-20 lg:px-0 px-5 py-10 max-w-[1170px] mx-auto'>


      {/* ================== Virtual Treatment Content ================ */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 aos">
        {servicesData && servicesData.map((service, index) =>
          <div key={index} className="shadow-sm rounded-md p-4"
            data-aos="zoom-out-up"
          >
            <div className='h-[230px]'>
              <LazyImage src={service.image} alt="mx-auto" className="h-full w-full object-cover rounded-md" />
            </div>

            <h2 className="text-lg uppercase my-8 text-nowrap overflow-hidden text-ellipsis">{service.title}</h2>
            <p>{service.description}</p>

            {/* ------ Linking ----- button ----- */}

            <p className='mt-5 gap-4 group inline-block'>
              <a href={`/serviceDetails?category=${service.link}`} className="flex items-center">
                <p className='mr-4 group-hover:text-green-400 hover:font-semibold'>Learn More</p>
                <p className=' rounded-full border border-slate-300 group-hover:border-green-400'>
                  < MdKeyboardDoubleArrowRight className='w-6 h-6 p-1 animate-pulse group-hover:text-green-600' />
                </p>
              </a>
            </p>
          </div>)}

      </div>
    </section>
  )
}

export default Services