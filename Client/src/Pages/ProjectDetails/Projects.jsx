import React from 'react'
import { Link } from 'react-router-dom'
import { FaLink } from "react-icons/fa";
import projects from "../../../public/projects.json"
const Projects = () => {
    const projectsData = [    
              {
                "project_id": 1,
                "project_name": "High-rise Apartment Building",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",            
                "location": "City Center",
                "start_date": "2024-04-01",
                "end_date": "2025-06-30",
                "status": "In Progress",
                "budget": 10000000,
                "contractor": "ABC Construction Inc.",
                "architect": "XYZ Architects",
                "description": "Construction of a 20-story high-rise apartment building with modern amenities."
              },
              {
                "project_id": 2,
                "project_name": "Commercial Office Complex",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Business District",
                "start_date": "2024-03-15",
                "end_date": "2025-08-31",
                "status": "Planning",
                "budget": 8000000,
                "contractor": "DEF Builders LLC",
                "architect": "PQR Design Studios",
                "description": "Development of a state-of-the-art office complex with retail spaces and parking facilities."
              },
              {
                "project_id": 3,
                "project_name": "Bridge Reconstruction",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "River Crossing",
                "start_date": "2024-05-10",
                "end_date": "2025-11-30",
                "status": "Under Review",
                "budget": 5000000,
                "contractor": "GHI Infrastructure Solutions",
                "architect": "LMN Civil Engineers",
                "description": "Reconstruction of an existing bridge to enhance structural integrity and accommodate increased traffic."
              },
              {
                "project_id": 4,
                "project_name": "Residential Housing Development",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Suburban Area",
                "start_date": "2024-06-20",
                "end_date": "2026-02-28",
                "status": "Approved",
                "budget": 12000000,
                "contractor": "JKL Homes Construction",
                "architect": "NOP Urban Planners",
                "description": "Construction of a residential housing development with green spaces, community facilities, and sustainable design."
              },
              {
                "project_id": 2,
                "project_name": "Commercial Office Complex",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Business District",
                "start_date": "2024-03-15",
                "end_date": "2025-08-31",
                "status": "Planning",
                "budget": 8000000,
                "contractor": "DEF Builders LLC",
                "architect": "PQR Design Studios",
                "description": "Development of a state-of-the-art office complex with retail spaces and parking facilities."
              },
              {
                "project_id": 3,
                "project_name": "Bridge Reconstruction",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "River Crossing",
                "start_date": "2024-05-10",
                "end_date": "2025-11-30",
                "status": "Under Review",
                "budget": 5000000,
                "contractor": "GHI Infrastructure Solutions",
                "architect": "LMN Civil Engineers",
                "description": "Reconstruction of an existing bridge to enhance structural integrity and accommodate increased traffic."
              },
              {
                "project_id": 4,
                "project_name": "Residential Housing Development",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Suburban Area",
                "start_date": "2024-06-20",
                "end_date": "2026-02-28",
                "status": "Approved",
                "budget": 12000000,
                "contractor": "JKL Homes Construction",
                "architect": "NOP Urban Planners",
                "description": "Construction of a residential housing development with green spaces, community facilities, and sustainable design."
              },
              {
                "project_id": 2,
                "project_name": "Commercial Office Complex",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Business District",
                "start_date": "2024-03-15",
                "end_date": "2025-08-31",
                "status": "Planning",
                "budget": 8000000,
                "contractor": "DEF Builders LLC",
                "architect": "PQR Design Studios",
                "description": "Development of a state-of-the-art office complex with retail spaces and parking facilities."
              },
              {
                "project_id": 3,
                "project_name": "Bridge Reconstruction",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "River Crossing",
                "start_date": "2024-05-10",
                "end_date": "2025-11-30",
                "status": "Under Review",
                "budget": 5000000,
                "contractor": "GHI Infrastructure Solutions",
                "architect": "LMN Civil Engineers",
                "description": "Reconstruction of an existing bridge to enhance structural integrity and accommodate increased traffic."
              },
              {
                "project_id": 4,
                "project_name": "Residential Housing Development",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Suburban Area",
                "start_date": "2024-06-20",
                "end_date": "2026-02-28",
                "status": "Approved",
                "budget": 12000000,
                "contractor": "JKL Homes Construction",
                "architect": "NOP Urban Planners",
                "description": "Construction of a residential housing development with green spaces, community facilities, and sustainable design."
              },
              {
                "project_id": 4,
                "project_name": "Residential Housing Development",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Suburban Area",
                "start_date": "2024-06-20",
                "end_date": "2026-02-28",
                "status": "Approved",
                "budget": 12000000,
                "contractor": "JKL Homes Construction",
                "architect": "NOP Urban Planners",
                "description": "Construction of a residential housing development with green spaces, community facilities, and sustainable design."
              },
              {
                "project_id": 5,
                "project_name": "Hospital Expansion",
                "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
                "location": "Medical District",
                "start_date": "2024-04-15",
                "end_date": "2025-10-15",
                "status": "Construction Complete",
                "budget": 15000000,
                "contractor": "MNO Builders and Healthcare Solutions",
                "architect": "QRS Medical Architects",
                "description": "Expansion of an existing hospital facility to accommodate a growing population and modern medical equipment."
              }                      
    ]

    console.log(projects)
      React.useEffect(()=>{
      window.scrollTo(0, 0);
    },[])

  return (
    <div className='w-full max-w-[1170px] mx-auto lg:px-0 px-8'>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8 py-10 ">

        {projects.map(project=>
        <div className="w-full h-48 mb-10 lg:mb-6">
         <Link to={`/projects/${project?._id}`} class="block w-full h-full relative overflow-hidden group">
         <div className='absolute top-0 left-0 h-full w-full'>
          <img src={project?.thumbnail} alt="" srcset=""  className='h-full w-full object-cover group-hover:scale-110 transition'/>
 <img alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-400' />
     <div className="hidden absolute top-0 left-0 h-full w-full group-hover:flex items-center justify-center bg-black/40 text-white text-xl"><FaLink /></div>
         </div>     
    </Link>   
    <a href={`projects/${project._id}`} className='block mx-auto my-2 text-center  font-semibold'>{project.project_name} </a>
    
    </div>
            )}
            </div>
    </div>
  )
}

export default Projects