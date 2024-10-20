import { BiRightArrowAlt } from "react-icons/bi";
import React from 'react';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
import logo from "../../assets/BMCLlogo.webp"
import { Player } from '@lottiefiles/react-lottie-player';
import ProjectsCountUp from '../../component/ProjectsCountUp/ProjectsCountUp';
import Hr from '../../component/HR/Hr';
import WhyChooseUsInitiative from "./WhyChooseUsInitiative";
import HistoryBanner from "./HistoryBanner";
import Members from "./Members";
import { BsArrowRight } from "react-icons/bs";
import CustomModal from "@/component/modal/CustomModal";
import LazyImage from "@/component/LazyLoader/LazyImage";

const AboutUs = () => {



  const shortIntroduce = [
    {
      title: "What We Do",
      des: "BENCHMARK CONSULTANTS excels in Commercial, Industrial, Residential, and Institutional building/Structure design, planning, Execution, and consultancy. Our dedication to excellence is evident in our commitment to delivering innovative solutions and exceptional service to our clients."
    },
    {
      title: "Our Mission",
      des: "Established in 2008, BENCHMARK CONSULTANTS is a leading firm specializing in Engineering Management, architecture, structural design, planning, and interior development. Our commitment to superior design and client service is matched only by our passion, integrity, and hard work."
    },
    {
      title: "Core Values",
      des: "At BENCHMARK CONSULTANTS, our core values of passion, integrity, and hard work define who we are. With a focus on professionalism and client care, we strive to exceed expectations in every project we undertake."
    },
  ]

  const [showModal, setShowModal] = React.useState(false)
  const src = showModal
    ? 'https://www.youtube.com/embed/do7aB3efxiY?si=UxQrnYkUiASgi0I3&start=4&autoplay=1'
    : 'https://www.youtube.com/embed/do7aB3efxiY?si=UxQrnYkUiASgi0I3&start=4';

  React.useEffect(() => {
    scrollTo(0, 0)
  }, [])
  return (
    <>
      <ParallaxImageBanner bgImage="https://i.ibb.co/D17ty8Z/aboutuspage.jpg" ssTitle="WAS ESTABLISHED IN 2008" title="Why Choose Us" subTitle="Having a dream of being a general contractor to build spectacular houses, I have started my journey working with a construction company in the year 2008 ." />

      {/* introduce part */}
      <div className='my-40 mx-auto aos'>
        <div className=' bg-muted myContainer mx-auto rounded-t-md  py-10 overflow-hidden relative'>
          <div className='aos grid myContainer mx-auto md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-10 relative'>
            {shortIntroduce?.map(({ title, des }, idx) => <div data-aos="fade-up" data-aos-delay="200" key={idx} className='group'>

              <hr className='border border-primary group-hover:border-thardary duration-200 mb-5 mt-2 max-w-[150px]' />
              <p className='text-secondary/80 min-h-[130px] text-justify text-sm'>{des}</p>
              <h1 className='text-secondary-foreground'>{title} </h1>
            </div>)}

            <LazyImage src={logo} className='absolute bottom-0 -right-24 -rotate-90 h-28 opacity-10 ' />
          </div>


        </div>
        <div data-aos="fade-up" className='h-[450px] bg-[url("https://i.ibb.co/JRbPGLT/image.png")] bg-cover bg-bottom flex items-center justify-center origin-bottom rounded-b-md w-full myContainer bg-muted   overflow-hidden relative'>

          <CustomModal id="memberDetails" content={<iframe
            className="w-full mt-32 md:mt-2 h-96 md:h-[450px] rounded-md md:w-[700px] lg:w-[900px]"
            src={src}
            title="Benchmark"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; allow"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            rel={0}

          ></iframe>}
            triggerText={<Player loop hover
              src="https://lottie.host/955df8d5-8669-40a9-bae0-fdd31005e4b6/Y98vzSb68w.json"
              className='h-40  z-50  cursor-pointer'
            ></Player>} />

        </div>
      </div>




      <div className='myContainer'>
        {/* company projects short info */}

        <Hr />
        <ProjectsCountUp />
        <Hr />


        {/* committed section */}
        <div className='flex lg:flex-row flex-col-reverse gap-10 items-center my-[130px] aos'>
          <div data-aos="fade-right" className='w-full'>
            <h1 className='text-4xl font-bold'>We are Committed to Build Homes with Superior Quality.</h1>
            <p className='text-secondary-foreground my-10'>We build multi-family and affordable housing communities, industrial facilities, public and private healthcare facilities, fitness centers and office buildings. We improve the supply chain management process, increase operational efficiencies and build environments.
              <br />
              <br />
              We redefine full-service and bring expertise across all project types, at all scales and under all procurement models. As innovative solution providers and construction specialists, we leverage our expertise to customize the right approach for your project to exceed your expectations.</p>
            <ul className='space-y-2 '>
              <li className="flex gap-2"><BiRightArrowAlt size={25} className="text-primary" /> We are New York's largest construction contractor.</li>
              <li className="flex gap-2"><BiRightArrowAlt size={25} className="text-primary" /> We always put construction quality and customer satisfaction first.</li>
              <li className="flex gap-2"><BiRightArrowAlt size={25} className="text-primary" /> Honesty, integrity and high values are at the core of what we do.</li>
            </ul>
          </div>
          <div data-aos="fade-left" className='w-full'>
            <LazyImage className='min-w-80' src="https://i.ibb.co/zx9mMQL/image.png" />
          </div>

        </div>


        {/* quote of ceo */}
        <Hr />
        <div className="bg-secondary border-x-4 border-thardary text-fourth rounded-md p-10 aos">
          <p data-aos="fade-down" className="text-muted"><span className="text-2xl font-bold ">"</span> At BENCHMARK CONSULTANTS, our commitment to excellence has been the driving force behind our success. As we reflect on our journey, we take pride in the diverse range of projects we have undertaken, each one showcasing our innovative solutions and unwavering dedication to client satisfaction. Our team of talented and passionate professionals has consistently pushed the boundaries of creativity and engineering precision to deliver projects that stand as BENCHMARKS <span className="text-2xl font-bold ">"</span></p>
          <p data-aos="fade-up" className="text-slate-400 mt-5 text-right">Moshiur Rahman  – CEO Company</p>
        </div>
        <Hr />



      </div>
      {/* why choose us component */}
      <div className="bg-muted py-20 my-[130px]">
        <WhyChooseUsInitiative />

      </div>

      {/* history banner */}
      <div className="bg-muted py-20 my-[130px]">
        <HistoryBanner />

      </div>



      {/* Members */}
      <div className="bg-muted py-20 my-[130px]">
        <Members />

      </div>


      <ParallaxImageBanner height={"h-[500px]"} btnText={"Find Your Chance"} btnLink={"/contact"} bgImage={"https://i.ibb.co/v1X7Kft/services.jpg"} title={"Ready to work together? Join with us today."} subTitle={"As a company that is 100 percent employee-owned, we collaborate and innovate to help our partners thrive. Our culture of ownership drives your success."} />



    </>
  );
};

export default AboutUs;