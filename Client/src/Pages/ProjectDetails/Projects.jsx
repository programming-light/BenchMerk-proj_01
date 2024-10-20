import React from 'react'
import { Link } from 'react-router-dom'
import { FaLink } from "react-icons/fa";
import Hr from '../../component/HR/Hr';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
import { useGetAllProjectsQuery } from '@/redux/features/addProject/addProjectApi';
import { ConvertToImgLink } from '@/utility/ConvertToLink';
import { useGetAllServicesTitleIdQuery } from '@/redux/features/service/serviceApi';
import Loading from '@/component/Loading/Loading';
import LazyImage from '@/component/LazyLoader/LazyImage';
import { useSelector } from 'react-redux';
import CPagination from '@/component/paginations/CPagination';
const Projects = () => {
  const { user } = useSelector((state) => state.authSlice);
  const [itemsPerPage, setItemsPerPage] = React.useState(10)
  const [selectedPage, setSelectedPage] = React.useState(1)
  const { isLoading, data, refetch } = useGetAllProjectsQuery({ page: (selectedPage - 1), size: itemsPerPage });
  console.log("🚀 ~ Projects ~ data:", data)

  const { data: services, isLoading: serviceLoading } = useGetAllServicesTitleIdQuery()
  const [projects, setProjects] = React.useState(data?.data?.filter(p => user ? p?.settings?.status === 'private' || p?.settings?.status === 'publish' : p?.settings?.status === 'publish') || [])
  const [allServices, setAllServices] = React.useState(services?.data || [])
  const [pages, setPages] = React.useState([])
  const handleTab = (activeData) => {
    const filteredData = data?.data?.filter(data => data?.service?._id === activeData)

    setProjects(filteredData?.filter(p => user ? p?.settings?.status === 'private' || p?.settings?.status === 'publish' : p?.settings?.status === 'publish'))
    if (activeData === "All") {
      setProjects(data?.data?.filter(p => user ? p?.settings?.status === 'private' || p?.settings?.status === 'publish' : p?.settings?.status === 'publish'))
    }
  }
  React.useEffect(() => {
    if (data?.data?.length > 0) {
      setProjects(data?.data?.filter(p => user ? p?.settings?.status === 'private' || p?.settings?.status === 'publish' : p?.settings?.status === 'publish'))
      const page = [...Array(Math.ceil(data?.count / itemsPerPage)).keys()]?.map(i => i + 1)
      setPages(page)
    }

    if (services?.data?.length > 0) {
      setAllServices(services?.data)
    }
    window.scrollTo(0, 0);
  }, [data, services])

  React.useEffect(() => {
    if (data?.data?.length > 0) {
      refetch()
    }
  }, [selectedPage, itemsPerPage]);

  if (isLoading || serviceLoading) return <Loading />

  return (
    <>
      <ParallaxImageBanner height={"h-[500px]"} overlyImg={"https://i.ibb.co/ZB7JYML/stock-building-white.png"} OverlyImgStyle={"rotate-0 opacity-20 hidden md:block"} bgImage={"https://i.ibb.co/GMrc8BJ/projects.jpg"} subTitle={"Embark on a Journey Through Our Vast Array of Projects: From Groundbreaking Innovations to Successful Implementations, Our Portfolio Represents the Depth of Our Expertise and Creativity. Click Here to Explore and Uncover the Stories Behind Our Successes."} title={"PROJECTS SHOWCASE"} />

      <div className='w-full max-w-[1170px] mx-auto lg:px-0 px-8'>

        <div className='flex justify-center md:justify-end mt-10 aos'>

          <select data-aos="fade-left" onChange={(e) => handleTab(e.target.value)} className='rounded-full   border-primary overflow-hidden space-y-2 text-primary border-2 px-5 py-2 font-medium duration-200 focus:border-thardary'>
            <option defaultChecked>All</option>
            {allServices?.map(({ title, _id }) => <option key={_id} value={_id} className={` text-secondary border-b`}>{title}</option>)}
          </select>
        </div>
        <Hr />
        <div className="grid aos sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8 py-10 ">

          {projects.map((project, idx) =>
            <div key={project?._id + idx} data-aos="fade-up" className="w-full h-48 mb-10 lg:mb-6 rounded-md shadow-lg p-1">
              <Link to={`/projects/${project?._id}`} className="block w-full h-full relative overflow-hidden group">
                <div className='absolute top-0 overflow-hidden shadow-md rounded-md left-0 h-full w-full'>
                  <LazyImage src={ConvertToImgLink(project?.thumbnail)} alt="benchmark bconsbd - thumbnail" srcSet="" className=' h-48 w-full object-cover duration-200 group-hover:scale-110 overflow-hidden transition' />
                  <div className="hidden absolute top-0 left-0 h-full w-full group-hover:flex items-center justify-center bg-black/40 text-white text-xl"><FaLink /></div>
                </div>
              </Link>
              <Link to={`projects/${project._id}`} className='block mx-auto my-2 text-center  font-semibold'>{project.project_name} </Link>

            </div>
          )}
          {projects?.length < 1 && <p className='text-secondary-foreground  font-medium text-lg'>No Data Found !!!</p>}
        </div>
        <div className='flex-grow' />
        {data?.count > 10 && <div className='mt-auto'>
          <CPagination dataLength={data?.count} itemsPerPage={itemsPerPage} setItemsPerPage={setItemsPerPage} selectedPage={selectedPage} setSelectedPage={setSelectedPage} pages={pages} setPages={setPages} />
        </div>}
      </div>
    </>
  )
}

export default Projects