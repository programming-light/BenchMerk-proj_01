import React from 'react'
import { Link } from 'react-router-dom'
import { FaLink } from "react-icons/fa";
import AllProjects from "../../../public/projects.json"
import services from '../../../public/services.json'
import Hr from '../../component/HR/Hr';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
const Projects = () => {
 const [activeTab, setActiveTab] = React.useState("")
 const [projects, setProjects] = React.useState([])
const allServices = services?.map(service=> service?.title)
    
      React.useEffect(()=>{
        if(AllProjects?.length> 0){
          setProjects(AllProjects)
        }
      window.scrollTo(0, 0);
    },[])


const handleTab = (activeData)=>{

 const filteredData = AllProjects?.filter(data=> data?.service?.service_name ===activeData)
 
  setProjects(filteredData)
 if(activeData === "All"){
  setProjects(AllProjects)
 }
setActiveTab(activeData)
}

  return (
   <>
   <ParallaxImageBanner height={"h-[500px]"}  overlyImg={"https://i.ibb.co/ZB7JYML/stock-building-white.png"} OverlyImgStyle={"rotate-0 opacity-20 hidden md:block"} bgImage={"https://i.ibb.co/KWLBDH4/projects.jpg"} subTitle={"Embark on a Journey Through Our Vast Array of Projects: From Groundbreaking Innovations to Successful Implementations, Our Portfolio Represents the Depth of Our Expertise and Creativity. Click Here to Explore and Uncover the Stories Behind Our Successes."}  title={"PROJECTS SHOWCASE"} />

    <div className='w-full max-w-[1170px] mx-auto lg:px-0 px-8'>

<div className='flex justify-end mt-10 aos'>
  
<select data-aos="fade-left" onChange={(e)=>handleTab(e.target.value)} className='rounded-full  border-primary overflow-hidden space-y-2 text-primary border-2 px-5 py-2 font-medium duration-200 focus:border-thardary'>
  <option defaultChecked>All</option>
  {allServices?.map((service, idx)=> <option key={idx}  className={` text-secondary border-b`}>{service}</option>)}
</select>
</div>
<Hr/>
        <div className="grid aos sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8 py-10 ">

        {projects.map(project=>
        <div key={project?._id} data-aos="fade-up" className="w-full h-48 mb-10 lg:mb-6 rounded-md shadow-lg p-1">
         <Link to={`/projects/${project?._id}`} className="block w-full h-full relative overflow-hidden group">
         <div className='absolute top-0 overflow-hidden shadow-md rounded-md left-0 h-full w-full'>
          <img src={project?.thumbnail} alt="" srcSet=""  className=' h-full w-full object-cover duration-200 group-hover:scale-110 overflow-hidden transition'/>
 <img alt="" srcSet="" className='h-full w-full object-cover group-hover:scale-110 transition duration-400' />
     <div className="hidden absolute top-0 left-0 h-full w-full group-hover:flex items-center justify-center bg-black/40 text-white text-xl"><FaLink /></div>
         </div>     
    </Link>   
    <Link to={`projects/${project._id}`} className='block mx-auto my-2 text-center  font-semibold'>{project.project_name} </Link>
    
    </div>
            )}
            {projects?.length <1 && <p className='text-secondary-foreground  font-medium text-lg'>No Data Found !!!</p>}
            </div>
    </div>
   </>
  )
}

export default Projects