import LazyImage from '@/component/LazyLoader/LazyImage';
import { ConvertToImgLink } from '@/utility/ConvertToLink';
import React from 'react'
import { LiaHandPointRight } from "react-icons/lia";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';

const servicesData = [
  {
    name: "Architectural",
    title: "Architectural Excellence Redefined",
    image: "https://i.imgur.com/ca19FKr.jpeg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "architectural",
  },
  {
    name: "Interior Design",
    title: "Architectural Excellence Redefined",
    image: "https://i.imgur.com/ttU0V8U.jpeg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "interior-design",
  },

  {
    name: "Structural Design",
    title: "Building Your Vision Strong.",
    image: "https://i.imgur.com/CF32wGb.jpeg",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.",
    link: "structural-design"
  }
]
const Services = () => {
  return (
    <section className='relative -top-20 lg:px-0 px-5 py-10 max-w-[1170px] mx-auto'>


      {/* ================== Virtual Treatment Content ================ */}

      <div className="grid grid-cols-1 px-2 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 aos pb-3">
        {servicesData && servicesData.map((service, index) =>
          <div key={index} className="shadow-md mb-3  bg-fourth rounded-md p-4"
            data-aos="zoom-out-up"
          >

            <LazyImage src={ConvertToImgLink(service?.image)} alt="benchmark bconsbd - thumbnail" className="h-[230px] w-full object-cover rounded-md" />


            <h2 className="text-lg uppercase my-8 text-nowrap overflow-hidden text-ellipsis">{service?.title}</h2>
            <p>{service?.description}</p>

            {/* ------ Linking ----- button ----- */}

            <div className='mt-5 gap-4 group inline-block'>
              <Link to='./services' className="flex items-center">
                <p className='mr-4 group-hover:text-green-400 hover:font-semibold'>Learn More</p>
                <p className=' rounded-full border border-slate-300 group-hover:border-green-400'>
                  < MdKeyboardDoubleArrowRight className='w-6 h-6 p-1 animate-pulse group-hover:text-green-600' />
                </p>
              </Link>
            </div>
          </div>)}

      </div>
    </section>
  )
}

export default Services