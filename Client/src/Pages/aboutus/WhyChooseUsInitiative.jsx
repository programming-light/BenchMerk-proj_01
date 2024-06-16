import { AiFillSafetyCertificate } from "react-icons/ai";
import { GiDiamondHard } from "react-icons/gi"; 
import { FaHandshake } from "react-icons/fa"; 
import { MdOutlineHealthAndSafety } from "react-icons/md"; 
import React from 'react';
import Hr from "../../component/HR/Hr";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";

const WhyChooseUsInitiative = () => {
    const initiatives = [
        {
          _id: 1,
          name: "Health & Safety",
          description: "Simple actions make a difference. It starts and ends with each employee striving to work safer every single day so they can return.",
          icon: <MdOutlineHealthAndSafety />
        },
        {
          _id: 2,
          name: "Professional Ethics",
          description: "Simple actions make a difference. It starts and ends with each employee striving to work safer every single day so they can return.",
          icon: <FaHandshake />
        },
        {
          _id: 3,
          name: "Experience & Quality",
          description: "Simple actions make a difference. It starts and ends with each employee striving to work safer every single day so they can return.",
          icon: <GiDiamondHard />   
        },
        {
          _id: 4,
          name: "Environmental Protection",
          description: "Simple actions make a difference. It starts and ends with each employee striving to work safer every single day so they can return.",
          icon: <AiFillSafetyCertificate />
        }
      ];
       
    return (
        <div className="myContainer aos">
<div className="flex flex-col md:flex-row gap-10 items-center">
<div data-aos="fade-right" className="w-full">
<h1 className='text-secondary-foreground'><b className='text-thardary'>♦️</b> WHY CHOOSE US</h1>
<h1 className="text-2xl md:text-5xl font-bold">We Know That Every Decision Has An Impact.</h1>
</div>
<p data-aos="fade-left" className="w-full">  
Developed in close collaboration with our partners and clients, combines industry knowledge, decades of experience, ingenuity and adaptability to deliver excellence to our clients.
</p>
</div>


<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20 aos">
    {initiatives?.map(({_id,name,icon,description})=> <div data-aos="fade-up" data-aos-delay="200" data-aos-duration="200" className="group  bg-secondary/5 p-4 md:bg-transparent md:p-0 rounded-md" key={_id}>
        <p className="text-6xl text-primary duration-200 group-hover:text-thardary group-hover:animate-bounce">{icon}</p>
        <h1 className="py-3 text-2xl font-bold">{name}</h1>
        <h1>{description}</h1>
    </div>)}
</div>
<Hr/>
<div className="flex flex-col gap-4 md:flex-row justify-center text-center md:text-left  md:justify-between items-center">
    <h2 className="text-xl font-semibold ">Our construction company is the perfect choice for your dream home. Contact us now today!</h2>
    {/* <Link to={"/contact"} className="btn-primary border-none group flex justify-between items-center text-wrap gap-4">CONSULTATION & QUOTE <span className="p-2 bg-primary "><BsArrowRight className="-rotate-45 group-last:group-hover:rotate-0 duration-500 group-last:group-hover:animate-pulse" size={20} /></span></Link> */}
</div>
        </div>
    );
};

export default WhyChooseUsInitiative;