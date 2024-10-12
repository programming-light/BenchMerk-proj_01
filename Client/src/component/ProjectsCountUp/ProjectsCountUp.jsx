import React from 'react';
import CountUp from 'react-countup';
const ProjectsCountUp = () => {
  const projectsAtGlance = [
    {
      title: "Construction Award",
      value: 5,
    },
    {
      title: "Experienced Workers",
      value: 25,
    },
    {
      title: "Happy Customer",
      value: 4,
    },
    {
      title: "Completed Projects",
      value: 425,
    },
  ]


  return (
    <div className='aos'>
      <div data-aos="zoom-out-left" className='grid md:grid-cols-2 lg:grid-cols-4 gap-5 bg-muted p-3 md:p-8 rounded-md'>
        {projectsAtGlance?.map(({ title, value }, idx) => <div data-aos="zoom-out-left" data-aos-delay="200" data-aos-duration="200" key={idx} className='flex  justify-center items-center gap-2 bg-secondary/5 md:bg-transparent p-3 rounded-md'>
          <h1 data-aos="flip-up" data-aos-delay="200" className='text-5xl sm:text-7xl min-w-32 font-bold text-primary text-nowrap'>         <CountUp
            start={0}
            end={value}
            duration={1.75}
            delay={1}
            className='text-nowrap'
            suffix={title === "Happy Customer" ? "k" : ""}

          /></h1>
          <h3 className='text-lg sm:text-xl text-secondary-foreground font-semibold w-32'>{title}</h3>
        </div>)}
      </div>
    </div>
  );
};

export default ProjectsCountUp;