

import LazyImage from '@/component/LazyLoader/LazyImage';
import React from 'react'
import { LiaHandPointRight } from "react-icons/lia";

const servicesData = [
  {
    name: "Architectural Design",
    image: "https://www.teamshane.com/wp-content/uploads/2021/08/home-design-hamilton-and-GTA-1024x884.jpg",
    descriptions: [
      "Client consultation and recommendations.",
      "Building code consultation and analysis.",
      "Compliance reviews and reports.",
      "Building 'As Builds' documentation for facility analysis and planning.",
      "Architectural and interior design, including all work required to establish current conditions on addition/renovation projects.",
      "Project cost estimation.",
      "Project construction documents.",
      "Assistance with bidding requirements and services.",
      "Coordination of building and other required permits for construction.",
      "3D visualization.",
      "Model Making for existing and proposed building."
    ]
  },
  {
    name: "Interior Design",
    image: "https://jumanji.livspace-cdn.com/magazine/wp-content/uploads/sites/3/2020/07/28034652/Contemporary-Interior-Design-Not-Style.jpg",
    descriptions: [
      "Interior space planning and concept design.",
      "Programming to assess space and furniture requirements.",
      "Interior color and finish material selection.",
      "Furniture selection, specifications, inventory and bidding documents.",
      "Interior finishes and furniture budgets.",
      "Custom furniture and casework design.",
      "Coordination to assure smooth transition to new or renovated space."
    ]
  },
  {
    name: "Structural Design",
    image: "https://jacobengineers.in/wp-content/uploads/structural-engineering-900px.jpg",
    descriptions: [
      "Client consultation and recommendations.",
      "Building code consulting and analysis.",
      "Compliance reviews and reports.",
      "Structural design with all works required to establish current conditions on addition/renovation projects.",
      "Project cost estimation.",
      "Project construction documentation.",
      "Assistance with bidding requirements and services.",
      "Coordination of building and other required permits for construction.",
      "Detail Engineering Assessment."
    ]
  }
]
const ServiceDetails = () => {
  return (
    <section className='py-20 max-w-[1170px] mx-auto'>
      <div className="container mt-24">

        {/* ================== Virtual Treatment Content ================ */}
        {servicesData && servicesData.map((service, index) =>
          <div key={index} className="flex flex-col lg:flex-row justify-between mb-10 gap-16 lg:gap-20 ">
            <div className="w-full lg:w-1/2 xl:w-[670px]">
              <h2 className="text-4xl font-bold">{service.name}</h2>
              <ul className="mt-12 ">
                {service.descriptions.map((item, index) =>
                  <li className='flex gap-2 py-1 '><p><LiaHandPointRight className='h-6 w-6 mr-2' /></p>  <p>{item}</p></li>
                )}
              </ul>
              <button className="button w-full py-2.5 mt-10 rounded-md bg-gradient-to-tr from-red-400 to-green-200 ">Explore</button>
            </div>


            {/* ================== Virtual Treatment Image ================ */}

            <div className="relative  z-10 flex justify-end  w-3/4 lg:w-1/2 xl:w-[770px] ">
              <LazyImage src={service.image} alt="mx-auto" className="ml-auto" />

            </div>

          </div>)}
      </div>
    </section>
  )
}

export default ServiceDetails