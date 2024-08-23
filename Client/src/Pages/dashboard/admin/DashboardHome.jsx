import { MdOutlinePendingActions } from "react-icons/md";
import { RiBaseStationLine } from "react-icons/ri";
import { GiBookPile } from "react-icons/gi";
import { MdIncompleteCircle } from "react-icons/md";
import { TiHeartFullOutline } from "react-icons/ti";
import { TbBuildingSkyscraper } from "react-icons/tb";
import { IoIosConstruct } from "react-icons/io";
import { FaHouseUser } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";
import { FaUserTimes } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import Loading from '@/component/Loading/Loading';
import { useGetDashboardDataQuery } from '@/redux/Dashboard/dashboardApi';
import React from 'react';
import DeviderText from "@/component/Devider/DeviderText";
import LazyImage from "@/component/LazyLoader/LazyImage";
import Table from "@/component/table/Table";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import { Link, useNavigate } from "react-router-dom";
import ReuseableChart from "@/component/Chart/ReuseableChart";

const DashboardHome = () => {
   const { isLoading, data } = useGetDashboardDataQuery('', { pollingInterval: 1000 * 3 })
   // const [isLoading, setIsLoading] = React.useState(true)
   // const [data, setData] = React.useState({})
   // const [error, setError] = React.useState(null);

   const navigate = useNavigate()
   console.log("🚀 ~ DashboardHome ~ data:", data)


   const chartData = {
      labels: ['Completed', 'Running', 'Upcoming ', 'Published', 'Pending'],
      datasets: [{
         label: 'Project Chart',
         data: [data?.projects?.completedCount, data?.projects?.underConstructionCount, data?.projects?.upcomingCount, data?.projects?.publishedCount, data?.projects?.pendingCount]
      }]
   };




   if (isLoading) {
      return <Loading />
   }
   return (
      <div>
         <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="flex items-center justify-between p-4 h-24 rounded bg-green-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <FaUsers className="text-primary" size={30} />
                     Total Users</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.users?.count}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-green-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>       <FaUserCheck className="text-primary" size={30} />
                     Total Active Users</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.users?.activeCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-green-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>     <FaUserTimes className="text-primary" size={30} />
                     Total DeActive Users</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.users?.inactiveCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-yellow-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <FaHouseUser className="text-primary" size={30} />
                     Total Clients</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.count}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-blue-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <IoIosConstruct className="text-primary" size={30} />
                     Total Services</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.services?.count}</b>
            </div>


            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <TbBuildingSkyscraper className="text-primary" size={30} />
                     Total Projects</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.count}</b>
            </div>

            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>    <TiHeartFullOutline className="text-primary" size={30} />
                     Total Completed Projects</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.completedCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <MdIncompleteCircle className="text-primary" size={30} />
                     Total Running Project</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.underConstructionCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p> <GiBookPile className="text-primary" size={30} />
                     Total Upcoming Projects</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.upcomingCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p>        <RiBaseStationLine className="text-primary" size={30} />
                     Total Published Projects</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.publishedCount}</b>
            </div>
            <div className="flex items-center justify-between p-4 h-24 rounded bg-cyan-100/50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <p> <MdOutlinePendingActions className="text-primary" size={30} />
                     Total Pending Projects</p>
               </p>
               <b className="text-thardary  text-5xl">{data?.projects?.pendingCount}</b>
            </div>
         </div>



         {/* 2ND ROW */}

         <DeviderText outSideBorder={'mt-20 mb-5'} textStyle={"-top-[15px]"} />
         <div className="flex gap-4 flex-wrap lg:flex-nowrap">

            {/* Recent Projects  Start*/}
            <div className="w-full dark:bg-gray-800 border-2 rounded-md pb-1 relative overflow-x-auto">
               <div className="min-w-[800px] bg-primary"> {/* Ensure this has a minimum width greater than the container's width */}
                  <p className="text-center font-semibold text-base cursor-pointer" onClick={() => navigate('../manage-projects/tabManageProject')} title="Click Here to see all Projects">
                     <span className="bg-white px-2 py-1 rounded-b-lg max-w-[200px]">RECENT PROJECTS</span>
                  </p>
               </div>
               <div className="grid grid-cols-5 min-w-[800px] font-medium justify-between text-base items-center p-3 bg-primary text-white">
                  <p className="col-span-2">Name</p>
                  <p>Date</p>
                  <p>Project Status</p>
                  <p>Status</p>
               </div>
               {data?.projects?.recent?.map(({ project_name, settings, thumbnail, _id, createdAt }) => (
                  <div className='grid grid-cols-5 min-w-[800px] font-medium text-base items-center justify-between px-2 bg-muted mt-1' key={_id}>
                     <div className='flex gap-2 items-center col-span-2'>
                        <LazyImage src={ConvertToImgLink(thumbnail)} className='h-10 w-10 rounded-md border-primary border-2 shadow-md' />
                        <h2 className='font-medium text-base'>{project_name}</h2>
                     </div>
                     <p>{new Date(createdAt).toLocaleDateString()}</p>
                     <p>{settings?.project_status}</p>
                     <p>{settings?.status}</p>
                  </div>
               ))}
               {data?.projects?.recent?.length > 0 ? '' : "There is no Data Found !!!"}
            </div>


            {/* Recent Projects  End*/}


            {/* CHart */}

            <div > <ReuseableChart type="bar" data={chartData} /></div>
            {/* chart */}
            {/* top Contributor Start */}
            <div
               title="Top Contributor"
               className="bg-gray-100/50  relative rounded-sm  flex flex-col gap-3  min-w-64  w-72 animate-border-gradient"
            >
               <p className="text-gray-800 absolute top-12 -left-12  uppercase rotate-90 opacity-20 font-bold">
                  Top Contributor
               </p>

               <div className="w-full flex justify-center relative">
                  <LazyImage
                     src={data?.topContributor?.image || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                     height={100}
                     width={100}
                     className="h-14 z-10 w-14 mt-2 relative  justify-items-center overflow-hidden rounded-full border-gray-300 border-2  bg-white "
                     alt={name}
                  />
                  <div className="border-y-2 py-[2px] top-1/2 border-gray-300 -translate-y-1/2 w-full absolute"></div>
               </div>
               <h1 className="text-sm font-semibold text-center text-gray-700">{data?.topContributor?.name}</h1>


               <div className="space-y-1">
                  <p className="flex justify-between bg-white  px-2 border-t   gap-2">
                     <b>Designation:</b> {data?.topContributor?.designation || "Employer"}
                  </p>
                  <p className="flex justify-between bg-white  border-y  px-2 gap-2">
                     <b>Rank:</b> <span>{data?.topContributor?.rank}st</span>
                  </p>
                  <p className="flex justify-between bg-white relative    px-2  gap-2">
                     <b>Total Projects:</b> {data?.topContributor?.totalProjects}
                  </p>
                  <p className="flex justify-between bg-white border-y  px-2  gap-2">
                     <b>Last Project Year:</b> {data?.topContributor?.lastCompletedDate}
                  </p>
                  <Link to={'/projects/' + data?.topContributor?.lastCompletedProject?.id} className="flex justify-between bg-white  px-2  gap-2">
                     <b>Last Project: </b> {data?.topContributor?.lastCompletedProject?.name?.length > 17 ? data?.topContributor?.lastCompletedProject?.name?.slice(0, 17) + '...' : data?.topContributor?.lastCompletedProject?.name}
                  </Link>

               </div>
            </div>
            {/* top Contributor End */}


         </div>
         <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <svg className="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                     <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 1v16M1 9h16" />
                  </svg>
               </p>
            </div>
            <div className="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <svg className="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                     <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 1v16M1 9h16" />
                  </svg>
               </p>
            </div>

         </div>

      </div>
   );
};

export default DashboardHome;