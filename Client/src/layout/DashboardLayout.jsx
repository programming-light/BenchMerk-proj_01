import { MdLeaderboard } from "react-icons/md";
import { FaUserClock } from "react-icons/fa";
import { MdAssignmentAdd } from "react-icons/md";
import { FaAddressCard } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import React from 'react';
import logo from '/BMCLlogo.webp'
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setDropboxStatus } from "@/redux/features/dropbox/dropBoxSlice";
import { Toaster } from "@/components/ui/toaster";

import useLogout from "@/utility/Hooks/useLogout";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { setTabValue } from "@/redux/features/tabsAndModal/tabSlice";
import CustomModal from "@/component/modal/CustomModal";
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";

const DashboardLayout = () => {
   const { user, avatar } = useSelector((state) => state.authSlice);
   const dispatch = useDispatch()
   const navigate = useNavigate()
   const { handleLogout } = useLogout()
   // states
   const [showProfile, setShowProfile] = React.useState(false)
   const [showSidebar, setShowSidebar] = React.useState(false)
   const [tutorial, setTutorial] = React.useState('')
   const [shouldRotate, setShouldRotate] = React.useState(false);
   const toggleSidebar = (argument) => {
      setShowSidebar(!showSidebar);
      // Set shouldRotate to true after 1 second
      setTimeout(() => {
         setShouldRotate(!showSidebar);
      }, 100);
   };

   // menu navigation
   const navLinkStyle = ({ isActive }) => isActive ? 'bg-gray-100 DSideNavLink group' : ' DSideNavLink group';
   const menu = <ul className=" font-medium flex flex-col ">
      {user?.role === 'admin' && <li>
         <NavLink to={'./home'} className={navLinkStyle}>
            <svg className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 21">
               <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
               <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
            </svg>
            <span className="ms-3">Dashboard</span>
         </NavLink>
      </li>}
      <li>
         <NavLink to={'./manage-projects/tabManageProject'} onClick={() => dispatch(setTabValue("tabManageProject"))} className={navLinkStyle}>
            <svg className="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 18">
               <path d="M6.143 0H1.857A1.857 1.857 0 0 0 0 1.857v4.286C0 7.169.831 8 1.857 8h4.286A1.857 1.857 0 0 0 8 6.143V1.857A1.857 1.857 0 0 0 6.143 0Zm10 0h-4.286A1.857 1.857 0 0 0 10 1.857v4.286C10 7.169 10.831 8 11.857 8h4.286A1.857 1.857 0 0 0 18 6.143V1.857A1.857 1.857 0 0 0 16.143 0Zm-10 10H1.857A1.857 1.857 0 0 0 0 11.857v4.286C0 17.169.831 18 1.857 18h4.286A1.857 1.857 0 0 0 8 16.143v-4.286A1.857 1.857 0 0 0 6.143 10Zm10 0h-4.286A1.857 1.857 0 0 0 10 11.857v4.286c0 1.026.831 1.857 1.857 1.857h4.286A1.857 1.857 0 0 0 18 16.143v-4.286A1.857 1.857 0 0 0 16.143 10Z" />
            </svg>
            <span className="flex-1 ms-3 whitespace-nowrap">Manage Projects</span>
            {/* <span className="inline-flex items-center justify-center px-2 ms-3 text-sm font-medium text-gray-800 bg-gray-100 rounded-full dark:bg-gray-700 dark:text-gray-300">Pro</span> */}
         </NavLink>
      </li>
      <li>
         <NavLink to={'./manage-service'} className={navLinkStyle}>
            <svg className="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 20">
               <path d="M17 5.923A1 1 0 0 0 16 5h-3V4a4 4 0 1 0-8 0v1H2a1 1 0 0 0-1 .923L.086 17.846A2 2 0 0 0 2.08 20h13.84a2 2 0 0 0 1.994-2.153L17 5.923ZM7 9a1 1 0 0 1-2 0V7h2v2Zm0-5a2 2 0 1 1 4 0v1H7V4Zm6 5a1 1 0 1 1-2 0V7h2v2Z" />
            </svg>
            <span className="flex-1 ms-3 whitespace-nowrap">Manage Service</span>
         </NavLink>
      </li>
      {user?.role === 'admin' && <li>
         <NavLink to={'./manage-client'} className={navLinkStyle}>
            <FaAddressCard className="text-xl text-secondary-foreground group-hover:text-secondary" />
            <span className="flex-1 ms-3 whitespace-nowrap">Client Info</span>
            <span className="inline-flex items-center justify-center w-3 h-3 p-3 ms-3 text-sm font-medium text-blue-800 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300">3</span>
         </NavLink>
      </li>}
      {user?.role === 'admin' && <li>
         <NavLink to={'./manage-users'} className={navLinkStyle}>
            <svg className="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
               <path d="M14 2a3.963 3.963 0 0 0-1.4.267 6.439 6.439 0 0 1-1.331 6.638A4 4 0 1 0 14 2Zm1 9h-1.264A6.957 6.957 0 0 1 15 15v2a2.97 2.97 0 0 1-.184 1H19a1 1 0 0 0 1-1v-1a5.006 5.006 0 0 0-5-5ZM6.5 9a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM8 10H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5Z" />
            </svg>
            <span className="flex-1 ms-3 whitespace-nowrap">Manage Users</span>
         </NavLink>
      </li>}
      <li>
         <NavLink to={'./self-attendance'} className={navLinkStyle}>
            <FaUserClock className="text-2xl text-secondary-foreground group-hover:text-secondary" /><span className="flex-1 ms-3 whitespace-nowrap">Self Attendance</span>
         </NavLink>
      </li>
      {user?.role === 'admin' && <li>
         <NavLink to={'./manage-attendance'} className={navLinkStyle}>
            <MdAssignmentAdd className="text-2xl text-secondary-foreground group-hover:text-secondary" /><span className="flex-1 ms-3 whitespace-nowrap">Manage Attendance</span>
         </NavLink>
      </li>
      }

      {/* <li>
         <NavLink to={'./leader-board'} className={navLinkStyle}>
            <MdLeaderboard className="text-2xl text-secondary-foreground group-hover:text-secondary" /><span className="flex-1 ms-3 whitespace-nowrap">Leader Board</span>
         </NavLink>
      </li> */}
   </ul>



   // route auto redirect to home 
   const route = (window.location?.pathname)?.split('/')
   const lastPathIndex = route.length - 1

   const handleTutorial = () => {
      // const tutorialMap = {
      //    home: 'https://www.youtube.com/embed/atJP-JmBw3c',
      //    'manage-projects': 'https://www.youtube.com/embed/yMg4DXHQooc',
      //    'manage-service': 'https://www.youtube.com/embed/3ATA2sxYzyI',
      //    'manage-client': 'https://www.youtube.com/embed/3ATA2sxYzyI',
      //    'manage-users': 'https://www.youtube.com/embed/3ATA2sxYzyI',
      //    'self-attendance': 'https://www.youtube.com/embed/3ATA2sxYzyI',
      // };

      // Set the tutorial based on the route or a default if not found
      // setTutorial(tutorialMap[route[2]]);
      dispatch(openModal('tutorial'))
   }
   React.useEffect(() => {
      if (window.location.hash.includes('#access_token')) {
         dispatch(setDropboxStatus(true))
      }
      if (route[lastPathIndex] === '' || route[lastPathIndex] === 'dashboard') navigate(user?.role === 'admin' ? './home' : './profile')
   }, [])


   return (
      <>
         <CustomModal id="tutorial" content={tutorial ? <iframe
            className="w-full mt-32 md:mt-2 h-96 md:h-[450px] rounded-md md:w-[700px] lg:w-[900px]"
            src={tutorial || ''}
            title="Benchmark Tutorial"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; allow"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            rel={0}

         ></iframe> : 'Sorry There is No Tutorial Video'}
         />


         {/* dashboard navbar */}
         <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200">
            <div className="px-3 py-3 lg:px-5 lg:pl-3">
               <div className="flex items-center justify-between">
                  <div className="flex items-center justify-start rtl:justify-end">
                     <button
                        onClick={toggleSidebar}
                        className="transition-all duration-300 inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
                     >
                        <span className="sr-only">Open sidebar</span>
                        {shouldRotate ? <AiOutlineClose
                           className={`w-6 h-6 text-thardary duration-300 ${showSidebar ? 'rotate-180' : '-rotate-180'}`}
                        /> :
                           <svg
                              className={`w-6 h-6 duration-300 ${showSidebar ? '-rotate-180' : 'rotate-180'}`}
                              aria-hidden="true"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                           >
                              <path
                                 clipRule="evenodd"
                                 fillRule="evenodd"
                                 d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                              ></path>
                           </svg>}
                     </button>
                     <a href="/dashboard/home" className="flex ms-2 md:me-24">
                        <LazyImage src={logo} className="h-10 me-3 bg-transparent" alt="BenchMark Logo bconsbd logo" />
                        <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap text-primary ">Benchmark</span>
                     </a>
                  </div>
                  <div className="flex items-center">
                     <div className="flex items-center ms-3">
                        <div>
                           <button onClick={() => setShowProfile(!showProfile)} type="button" className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600" aria-expanded="false" data-dropdown-toggle="dropdown-user">
                              <span className="sr-only">Open user menu</span>

                              <LazyImage className="w-8 h-8 rounded-full" src={avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'} alt="benchmark bconsbd - user photo" />
                           </button>
                        </div>
                        <div className={`z-50  my-4 text-base list-none bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600 ${showProfile ? 'absolute top-8 right-2' : 'hidden'}`} id="dropdown-user">
                           <div className="px-4 py-3" role="none">
                              <p className="text-sm text-gray-900 dark:text-white" role="none">
                                 {user?.name}
                              </p>
                              <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-300" role="none">
                                 {user?.email}
                              </p>
                           </div>
                           <ul className="py-1" role="none">
                              {user?.role === 'admin' && <li>
                                 <Link to={'./home'} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white" role="menuitem">Dashboard</Link>
                              </li>
                              }
                              <li>
                                 <Link to={'./profile'} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white" role="menuitem">Profile</Link>
                              </li>
                              <li>
                                 <Link to={'/'} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white" role="menuitem">Home</Link>
                              </li>
                              <li onClick={handleTutorial}>
                                 <button className="block px-4 py-2 text-sm w-full text-left text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white" role="menuitem">Tutorial</button>
                              </li>
                              <li onClick={() => handleLogout()}>
                                 <Link className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white" role="menuitem">Sign out</Link>
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </nav>

         {/* dashboard sidebar navigator menu */}
         <aside id="logo-sidebar" className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700 ${showSidebar && 'translate-x-0'}`} aria-label="Sidebar">
            <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
               {menu}
            </div>
         </aside>


         {/* dashboard outlet content */}
         <div className="p-1 sm:ml-64 " onClick={() => {
            setShowSidebar(false)
            setTimeout(() => setShouldRotate(false), 100)
         }}>
            <div className="md:p-4 md:border-2 min-h-[calc(100vh-90px)] md:border-gray-200 md:border-dashed rounded-lg mb-4 dark:border-gray-700 p-1 mt-14">

               <Outlet />
               <Toaster />
            </div>
         </div>

      </>
   );
};

export default DashboardLayout;
