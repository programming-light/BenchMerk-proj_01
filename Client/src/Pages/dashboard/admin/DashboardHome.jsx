import { GiEmptyHourglass } from "react-icons/gi";
import { MdOutlineCoPresent } from "react-icons/md";
import { MdCoPresent } from "react-icons/md";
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
import CountUp from "react-countup";

const DashboardHome = () => {
   const { isLoading, data, refetch } = useGetDashboardDataQuery('', { pollingInterval: 1000 * 30 })
   // const [isLoading, setIsLoading] = React.useState(true)
   // const [data, setData] = React.useState({})
   // const [error, setError] = React.useState(null);

   const navigate = useNavigate()


   const chartData = {
      labels: ['Completed', 'Running', 'Upcoming ', 'Published', 'Pending'],
      datasets: [{
         label: 'Project Chart',
         data: [data?.projects?.completedCount, data?.projects?.underConstructionCount, data?.projects?.upcomingCount, data?.projects?.publishedCount, data?.projects?.pendingCount]
      }]
   };
   const attenDanceData = {
      labels: ['Todays Absents', 'Todays Presents', 'Month avg presents', 'Month avg Absents '],
      datasets: [{
         label: 'Attendance Chart',
         data: [data?.absentAttendees, data?.totalAttendees, data?.monthAvgPresents, data?.monthAvgAbsents]
      }]
   };
   const stats = [
      { icon: FaUsers, label: 'Total Users', value: data?.totalUsers, bgColor: 'bg-green-100/50' },
      { icon: FaUserCheck, label: 'Total Active Users', value: data?.users?.activeCount, bgColor: 'bg-green-100/50' },
      { icon: FaUserTimes, label: 'Total DeActive Users', value: data?.users?.inactiveCount, bgColor: 'bg-green-100/50' },
      { icon: IoIosConstruct, label: 'Total Services', value: data?.totalServices, bgColor: 'bg-blue-100/50' },
      { icon: TbBuildingSkyscraper, label: 'Total Projects + Clients', value: data?.totalProjects, bgColor: 'bg-cyan-100/50' },
      { icon: TiHeartFullOutline, label: 'Total Completed Projects', value: data?.projects?.completedCount, bgColor: 'bg-cyan-100/50' },
      { icon: MdIncompleteCircle, label: 'Total Running Project', value: data?.projects?.underConstructionCount, bgColor: 'bg-cyan-100/50' },
      { icon: GiBookPile, label: 'Total Upcoming Projects', value: data?.projects?.upcomingCount, bgColor: 'bg-cyan-100/50' },
      { icon: RiBaseStationLine, label: 'Total Published Projects', value: data?.projects?.publishedCount, bgColor: 'bg-cyan-100/50' },
      { icon: MdOutlinePendingActions, label: 'Total Pending Projects', value: data?.projects?.pendingCount, bgColor: 'bg-cyan-100/50' },
      { icon: MdCoPresent, label: 'Todays Presents', value: data?.totalAttendees, bgColor: 'bg-amber-100/50' },
      { icon: MdOutlineCoPresent, label: 'Todays Absents', value: data?.absentAttendees, bgColor: 'bg-amber-100/50' },
   ];



   if (isLoading) {
      return <Loading />
   }

   if (!data) {
      setTimeout(() => {
         document.location.reload();
      }, 1000)
   }
   return (
      <div>
         {/* cards */}

         <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
            {stats.map(({ icon: Icon, label, value, bgColor }, index) => (
               <div key={index} className={`flex items-center justify-between p-4 h-24 rounded ${bgColor ? bgColor : ''} dark:bg-gray-800`}>
                  <div className="text-2xl text-gray-400 dark:text-gray-500  items-center">
                     <Icon className="text-primary" size={30} />
                     <span className={label?.length > 20 ? "text-base" : ''}>{label}</span>
                  </div>
                  <CountUp
                     start={0}
                     end={value}
                     duration={1.6}
                     delay={1}
                     className="text-nowrap text-thardary text-5xl font-bold"
                  />
               </div>
            ))}
         </div>


         {/* 2ND ROW */}

         <DeviderText outSideBorder={'mt-20 mb-5'} text={"Info Board"} textStyle={"-top-[15px]"} />
         <div className="flex gap-4 flex-wrap lg:flex-nowrap">



            {/* CHart  projects*/}
            <div className="min-w-[300px]  w-full"> <ReuseableChart type="bar" data={chartData} /></div>

            {/* chart end */}



            {/* top Contributor Start */}
            <div
               title="Top Contributor"
               className="bg-gray-100/50  relative rounded-sm  flex flex-col gap-3  min-w-64  w-full md:w-72 animate-border-gradient"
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
                     alt={'benchmark bconsbd - ' + data?.topContributor?.name}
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
                  <p className="flex justify-between bg-white    px-2 gap-2">
                     <b>Total Presents:</b> <span>{data?.topContributor?.totalPresentDay}</span>
                  </p>
                  <p className="flex justify-between bg-white  border-y  px-2 gap-2">
                     <b>Total Absents:</b> <span>{data?.topContributor?.totalAbsentsDay}</span>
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

            {/* attendance Chart */}
            {(data?.absentAttendees || data?.totalAttendees || data?.monthAvgPresents || data?.monthAvgAbsents) ? <div className="min-w-[300px] max-w-[400px] w-full">  <ReuseableChart type="doughnut" data={attenDanceData} /></div> : <div className="min-w-[300px] max-w-[400px] w-full border-2 rounded-md text-center flex items-center justify-center text-thardary gap-3 "> <GiEmptyHourglass className="animate-pulse" size={35} />  <h1>There is no attendance Sheet on this month</h1></div>}
         </div>

         <DeviderText outSideBorder={'mt-20 mb-5'} text={"RECENT"} textStyle={"-top-[15px]"} />

         <div className="grid lg:grid-cols-2 gap-4  mb-4">


            {/* Recent Projects  Start*/}
            <div className="w-full dark:bg-gray-800 border-2 rounded-md pb-1 relative overflow-x-auto">
               <div className="min-w-[600px] bg-primary"> {/* Ensure this has a minimum width greater than the container's width */}
                  <p className="md:text-center  font-semibold text-base cursor-pointer" onClick={() => navigate('../manage-projects/tabManageProject')} title="Click Here to see all Projects">
                     <span className="bg-white px-2 py-1 rounded-b-lg max-w-[200px]">RECENT PROJECTS</span>
                  </p>
               </div>
               <div className="grid grid-cols-5 min-w-[600px] font-medium justify-between text-base items-center p-3 bg-primary text-white">
                  <p className="col-span-2">Name</p>
                  <p>Date</p>
                  <p>Project Status</p>
                  <p>Status</p>
               </div>
               {data?.recentProjects?.map(({ project_name, settings, thumbnail, _id, createdAt }) => (
                  <div className='grid grid-cols-5 min-w-[600px] font-medium text-base items-center justify-between px-2 bg-muted mt-1' key={_id}>
                     <div className='flex gap-2 items-center col-span-2'>
                        <LazyImage src={ConvertToImgLink(thumbnail)} className='h-10 w-10 rounded-md border-primary border-2 shadow-md' />
                        <h2 className={`font-medium text-base ${project_name?.length > 15 ? "text-xs" : ''}`} title={project_name}>{project_name?.length > 20 ? project_name?.slice(0, 20) + '...' : project_name}</h2>
                     </div>
                     <p>{new Date(createdAt).toLocaleDateString()}</p>
                     <p>{settings?.project_status}</p>
                     <p>{settings?.status}</p>
                  </div>
               ))}
               {data?.recentProjects?.length > 0 ? '' : "There is no Data Found !!!"}
            </div>
            {/* Recent Projects  End*/}


            {/* Recent Projects  Start*/}
            <div className="w-full dark:bg-gray-800 border-2 rounded-md pb-1 relative overflow-x-auto">
               <div className="min-w-[600px] bg-primary"> {/* Ensure this has a minimum width greater than the container's width */}
                  <p className="md:text-center  font-semibold text-base cursor-pointer" onClick={() => navigate('../manage-attendance')} title="Click Here to see all Attendees Today">
                     <span className="bg-white px-2 py-1 rounded-b-lg max-w-[200px]">Earliest 5 Attendees Today</span>
                  </p>
               </div>
               <div className="grid grid-cols-5 min-w-[600px] font-medium justify-between text-base items-center p-3 bg-primary text-white">
                  <p className="col-span-2">Name</p>
                  <p>Job</p>
                  <p>Entry Time</p>
                  <p>Status</p>
               </div>
               {data?.top5FirstEntry?.map(({ name, job, avatar, entry_time }, idx) => (
                  <div className='grid grid-cols-5 min-w-[600px] font-medium text-base items-center justify-between px-2 bg-muted mt-1' key={idx}>
                     <div className='flex gap-2 items-center col-span-2'>
                        <LazyImage src={ConvertToImgLink(avatar || 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg')} className='h-10 w-10 rounded-md border-primary border-2 shadow-md' />
                        <h2 className='font-medium text-base'>{name}</h2>
                     </div>
                     <p title={job || 'Employee'} className={job?.length > 15 ? "text-xs" : ''}>{job}</p>
                     <p>{entry_time}</p>
                     <p>{entry_time && 'Present'}</p>
                  </div>
               ))}
               {data?.top5FirstEntry?.length > 0 ? '' : "There is no Data Found !!!"}
            </div>
            {/* Recent Projects  End*/}

            {/* 

            <div className="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
               <p className="text-2xl text-gray-400 dark:text-gray-500">
                  <svg className="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                     <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 1v16M1 9h16" />
                  </svg>
               </p>
            </div> */}

         </div>

      </div>
   );
};

export default DashboardHome;