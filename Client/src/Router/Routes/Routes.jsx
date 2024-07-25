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


const router = createBrowserRouter([
    // {
    //     path: "/",
    //     element: <Main />,
    //     errorElement: <ErrorPage />,
    //     children: [
    //         {
    //             path: "/loading",
    //             element: <Loading />
    //         },
    //         {
    //             path: "/",
    //             element: <Home />
    //         },
    //         {
    //             path: "/home",
    //             element: <Home />
    //         },
    //         {
    //             path: "/contact",
    //             element: <ContactUs />
    //         },
    //         {
    //             path: "/blog/:name",
    //             element: <BlogProject />
    //         },
    //         {
    //             path: "/projects",
    //             element: <Projects />
    //         },
    //         {
    //             path: "/services",
    //             element: <Services />
    //         },
    //         {
    //             path: "/serviceDetails/:id",
    //             element: <ServiceDetail />
    //         },
    //         {
    //             path: "/projects/:id",
    //             element: <SpecificProject />
    //         },
    //         {
    //             path: "/serviceDetails",
    //             element: <ServiceDetails />
    //         },
    //         {
    //             path: "/aboutus",
    //             element: <AboutUs />
    //         }
    //     ]
    // },

    // {
    //     path: "/dashboard",
    //     errorElement: <ErrorPage />,
    //     element: <DashboardLayout />,
    //     children: [
    //         {
    //             path: '/home',
    //             element: <DashboardHome />
    //         },
    //         {
    //             path: "/manage-projects",
    //             element: <ManageProjects />
    //         },
    //         {
    //             path: "/manage-service",
    //             element: <ManageServices />
    //         },
    //         {
    //             path: "/manage-client",
    //             element: <MangeClients />
    //         },
    //         {
    //             path: "/manage-users",
    //             element: <ManageUsers />
    //         }
    //     ]
    // },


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
        errorElement: <ErrorPage />,
        children: [
            {
                path: 'home',
                element: <DashboardProtector><DashboardHome /></DashboardProtector>
            },
            {
                path: 'manage-projects',
                element: <DashboardProtector><ManageProjects /></DashboardProtector>
            },
            {
                path: 'manage-projects/:access_id',
                element: <DashboardProtector> <ManageProjects /></DashboardProtector>
            },
            {
                path: 'manage-projects/tabManageProject/update/:id',
                element: <DashboardProtector> <AddProject /></DashboardProtector>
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