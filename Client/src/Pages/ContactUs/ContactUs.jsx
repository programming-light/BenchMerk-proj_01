import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { GoLocation } from "react-icons/go";
import { FiSmartphone } from "react-icons/fi";
import { FiClock } from "react-icons/fi";
import React from 'react';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
import { Link } from "react-router-dom";
import ContactUsForm from "./ContactUsForm";

const ContactUs = () => {

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [])

  const contactInformation = [
    {
      type: "Location",
      icon: <GoLocation />,
      details: [
        "Plot: 658, Road: 09, Avenue: 04,",
        "Mirpur DOHS, Mirpur, Dhaka"
      ]
    },
    {
      type: "Contact Details",
      icon: <FiSmartphone />,
      details: [
        <a href="tel:8801913737730">+8801913737730</a>,
        <a href="mailto:info@bconsbd.com">info@bconsbd.com</a>
      ]
    },
    {
      type: "Hours of Operation",
      icon: <FiClock />,
      details: [
        "WEEK DAYS: 05:00 – 22:00",
        "SATURDAY: 08:00 – 18:00",
        "SUNDAY: CLOSED"
      ]
    }
  ];


  return (
    <div className="aos">
      <ParallaxImageBanner bgImage={"https://i.ibb.co/5LstkG2/contactwithus.jpg"} title={"Contact Us"} subTitle={"Connect with Benchmark Construction: Your Trusted Partner for Quality Building Solutions and Unmatched Professionalism. Reach out to Us Today for Expert Guidance, Seamless Communication, and a Commitment to Excellence in Every Project."} tStyle={"lg:text-5xl"} ssTitle={"WE SUPPORT YOU 24/7"}
        height={"h-[500px] md:h-[40vh]"} ssStyle={"pt-10"} subStyle={"text-justify"}
      />


      <div data-aos="fade-down" ata-aos-anchor-placement="top-center" className='myContainer mt-10 aos'>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.4653075784477!2d90.36688967604604!3d23.837605385421604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c14970ca7485%3A0xd72ee54c1b61e245!2sBENCHMARK%20CONSULTANTS!5e0!3m2!1sen!2sbd!4v1712313824837!5m2!1sen!2sbd"
          width="100%"
          height="450"
          style={{ filter: 'brightness(90%)' }} // Adjust brightness for desired darkness
          className="border-primary border rounded-md"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>



        <h1 data-aos="fade-down" ata-aos-anchor-placement="top-center" className='text-center text-2xl text-primary my-5 font-semibold'>WE ARE IN DHAKA, BD</h1>


        <div className='grid md:grid-cols-3 gap-10  text-center justify-center items-start aos'>
          {contactInformation?.map(({ type, details, icon }, idx) => <div data-aos="fade-up" ata-aos-anchor-placement="top-center" key={idx} className="flex flex-col gap-2 justify-center items-center">
            <h1 className='text-4xl text-thardary  '>{icon}</h1>
            <h2 className='text-lg font-semibold mb-2 -mt-2 text-thardary uppercase'>{type}</h2>
            <ul className='text-sm text-gray-500 leading-4'>
              {details?.map((detail, idx) => <li key={idx}>{detail}</li>)}
            </ul>
          </div>)}
        </div>



        {/*  social Icon */}

        <div data-aos="fade-down" ata-aos-anchor-placement="bottom-center" className="flex gap-4 justify-center items-center py-2 my-6 border-y  text-2xl text-thardary ">
          <a href="https://www.facebook.com/bmclbd/" target="_blank"><FaFacebook /></a>
          <a href="https://www.linkedin.com/company/benchmark-consultants-bd/" target="_blank"><FiLinkedin /></a>
          <a href="https://www.youtube.com/@bconsbd" target="_blank"><FaYoutube /></a>

        </div>


        <div>
          <ContactUsForm />
        </div>

      </div>
    </div>
  );
};

export default ContactUs;