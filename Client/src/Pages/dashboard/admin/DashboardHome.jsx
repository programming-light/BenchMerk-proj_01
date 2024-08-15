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

const DashboardHome = () => {
   const { isLoading, data } = useGetDashboardDataQuery('', { pollingInterval: 1000 * 60 * 1 })
   console.log("🚀 ~ DashboardHome ~ data:", data)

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
         <div className="flex gap-4">
            <div className="flex w-full items-center justify-center h-48 mb-4 rounded bg-gray-50 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <svg className="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                     <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 1v16M1 9h16" />
                  </svg>
               </p>
            </div>
            <div
               title="Top Contributor"
               className="bg-gray-100/50 relative h-48 rounded-sm  flex flex-col gap-3   w-72 animate-border-gradient"
            >
               <p className="text-gray-800 absolute top-12 -left-12  uppercase rotate-90 opacity-20 font-bold">
                  Top Contributor
               </p>

               <div className="w-full flex justify-center relative">
                  <img
                     src={data?.topContributor?.image || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                     height={100}
                     width={100}
                     className="h-14 z-10 w-14 mt-2 justify-items-center overflow-hidden rounded-full border-gray-300 border-2 shadow-md"
                     alt={name}
                  />
                  <div className="border-y-2 py-[2px] top-1/2 border-gray-300 -translate-y-1/2 w-full absolute"></div>
               </div>
               <h1 className="text-sm font-semibold text-center text-gray-700">{data?.topContributor?.name}</h1>
               <p className="flex justify-between bg-white  px-2 border-t   gap-2">
                  <b>Designation:</b> {data?.topContributor?.designation}
               </p>
               <p className="flex justify-between bg-white relative -top-2 border-y  px-2 p-1 gap-2">
                  <b>Total Projects:</b> {data?.topContributor?.totalProjects}
               </p>
            </div>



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