import { createBrowserRouter } from "react-router-dom";

import { Home } from "../../Pages";
import Projects from "../../Pages/ProjectDetails/Projects";
import SpecificProject from "../../Pages/ProjectDetails/SpecificProject";
import Services from "../../Pages/Services/Services";
import ServiceDetail from "../../Pages/Services/ServiceDetail";
import ContactUs from "../../Pages/ContactUs/ContactUs";
import ErrorPage from "../../Pages/ErrorPage/ErrorPage";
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
import LegalPolicy from "@/Pages/PrivacyPolicy/LegalPolicy";
import ResetPasswordPage from "@/Pages/Auth/ResetPassword";
import DProfile from "@/Pages/dashboard/shared/DProfile";
import SelfAttendance from "@/Pages/dashboard/shared/SelfAttendance/SelfAttendance";
import Leaderboard from "@/Pages/dashboard/shared/Leaderboard";
import AdminProtector from "@/Protector/AdminProtector";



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
                path: "/aboutus",
                element: <AboutUs />
            },
            {
                path: "/privacy-policy",
                element: <LegalPolicy />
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
                path: '',
                element: <DashboardProtector><AdminProtector><DashboardHome /></AdminProtector></DashboardProtector>
            },
            {
                path: 'home',
                element: <DashboardProtector><AdminProtector><DashboardHome /></AdminProtector></DashboardProtector>
            },
            {
                path: 'profile',
                element: <DashboardProtector><DProfile /></DashboardProtector>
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
                element: <DashboardProtector><AdminProtector> <MangeClients /></AdminProtector></DashboardProtector>
            },
            {
                path: 'manage-users/',
                element: <DashboardProtector><AdminProtector><ManageUsers /></AdminProtector></DashboardProtector>
            },
            {
                path: 'manage-users/:dynamic',
                element: <DashboardProtector><AdminProtector><ManageUsers /></AdminProtector></DashboardProtector>
            },
            {
                path: 'self-attendance',
                element: <DashboardProtector><SelfAttendance /></DashboardProtector>
            },
            {
                path: 'manage-attendance',
                element: <DashboardProtector><AdminProtector><ManageAttendance /></AdminProtector></DashboardProtector>
            },
            {
                path: 'manage-attendance/monthly',
                element: <DashboardProtector> <AdminProtector><MonthlyPresents /></AdminProtector></DashboardProtector>
            },
            {
                path: 'leader-board',
                element: <DashboardProtector><Leaderboard /></DashboardProtector>
            },
            {
                path: "register-user",
                element: <AdminProtector> <SignUp /></AdminProtector>
            },
        ]
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/reset-password/:token",
        element: <ResetPasswordPage />
    },
    {
        path: "/reset-password",
        element: <ResetPasswordPage />
    },

])

export default router;