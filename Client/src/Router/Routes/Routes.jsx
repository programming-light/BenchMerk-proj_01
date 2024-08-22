import { createBrowserRouter } from "react-router-dom";

import { Home, ServiceDetails } from "../../Pages";
import Projects from "../../Pages/ProjectDetails/Projects";
import BlogProject from "../../Pages/ProjectDetails/BlogProject";
import SpecificProject from "../../Pages/ProjectDetails/SpecificProject";
import Services from "../../Pages/Services/Services";
import ServiceDetail from "../../Pages/Services/ServiceDetail";
import ContactUs from "../../Pages/ContactUs/ContactUs";
import ErrorPage from "../../Pages/ErrorPage/ErrorPage";
import Loading from "../../component/Loading/Loading";
import Main from "../../layout/Main";
import AboutUs from "../../Pages/aboutus/AboutUs";
import Login from "../../Pages/Auth/Login";
import SignUp from "../../Pages/Auth/SignUp";
import ManageUsers from "../../Pages/dashboard/admin/ManageUsers/ManageUsers";
import DashboardHome from "../../Pages/dashboard/admin/DashboardHome";
import ManageServices from "../../Pages/dashboard/admin/ManageService/ManageServices";
import MangeClients from "../../Pages/dashboard/admin/ManageClients/MangeClients";
import DashboardLayout from "../../layout/DashboardLayout";
import ManageProjects from "../../Pages/dashboard/admin/ManageProject/ManageProjects";
import DashboardProtector from "@/Protector/DashboardProtector";
import AddProject from "@/Pages/dashboard/admin/ManageProject/AddProject";
import AddService from "@/Pages/dashboard/admin/ManageService/AddService";
import ManageAttendance from "@/Pages/dashboard/admin/ManageAttendance/ManageAttendance";
import MonthlyPresents from "@/Pages/dashboard/admin/ManageAttendance/MonthlyPresents";


const router = createBrowserRouter([
    {
        path: "/",
        element: <Main />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/home",
                element: <Home />
            },
            {
                path: "/contact",
                element: <ContactUs />
            },
            {
                path: "/blog/:name",
                element: <BlogProject />
            },
            {
                path: "/projects",
                element: <Projects />
            },
            {
                path: "/services",
                element: <Services />
            },
            {
                path: "/serviceDetails/:id",
                element: <ServiceDetail />
            },
            {
                path: "/projects/:id",
                element: <SpecificProject />
            },
            {
                path: "/serviceDetails",
                element: <ServiceDetails />
            },
            {
                path: "/aboutus",
                element: <AboutUs />
            }
        ]
    },
    {
        path: "/dashboard",
        element: <DashboardProtector><DashboardLayout /></DashboardProtector>,
        // element: <DashboardLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: 'home',
                element: <DashboardProtector><DashboardHome /></DashboardProtector>
            },
            {
                path: 'manage-projects',
                element: <DashboardProtector> <ManageProjects /> </DashboardProtector>
            },
            {
                path: 'manage-projects/:access_id',
                element: <DashboardProtector> <ManageProjects /> </DashboardProtector>
            },
            {
                path: 'manage-projects/tabManageProject/update/:id',
                element: <DashboardProtector> <AddProject /> </DashboardProtector>
            },
            {
                path: 'manage-service',
                element: <DashboardProtector><ManageServices /></DashboardProtector>
            },
            {
                path: 'manage-service/:dynamic',
                element: <DashboardProtector><ManageServices /></DashboardProtector>
            },
            {
                path: 'manage-service/tabManageService/update/:id',
                element: <DashboardProtector> <AddService /> </DashboardProtector>
            },
            {
                path: 'manage-client',
                element: <DashboardProtector> <MangeClients /></DashboardProtector>
            },
            {
                path: 'manage-users/',
                element: <DashboardProtector><ManageUsers /></DashboardProtector>
            },
            {
                path: 'manage-users/:dynamic',
                element: <DashboardProtector><ManageUsers /></DashboardProtector>
            },
            {
                path: 'manage-attendance',
                element: <DashboardProtector><ManageAttendance /></DashboardProtector>
            },
            {
                path: 'manage-attendance/monthly',
                element: <DashboardProtector><MonthlyPresents /></DashboardProtector>
            },
            {
                path: "register-user",
                element: <SignUp />
            },
        ]
    },
    {
        path: "/login",
        element: <Login />
    },

])

export default router;