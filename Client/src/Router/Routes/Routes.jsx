import { createBrowserRouter } from "react-router-dom";
import React, { lazy, Suspense } from "react";



// Lazy load components
const Home = lazy(() => import("@/Pages/Home/Home"));
const Projects = lazy(() => import("../../Pages/ProjectDetails/Projects"));
const SpecificProject = lazy(() => import("../../Pages/ProjectDetails/SpecificProject"));
const Services = lazy(() => import("../../Pages/Services/Services"));
const ServiceDetail = lazy(() => import("../../Pages/Services/ServiceDetail"));
const ContactUs = lazy(() => import("../../Pages/ContactUs/ContactUs"));
const ErrorPage = lazy(() => import("../../Pages/ErrorPage/ErrorPage"));
const Main = lazy(() => import("../../layout/Main"));
const AboutUs = lazy(() => import("../../Pages/aboutus/AboutUs"));
const Login = lazy(() => import("../../Pages/Auth/Login"));
const SignUp = lazy(() => import("../../Pages/Auth/SignUp"));
const ManageUsers = lazy(() => import("../../Pages/dashboard/admin/ManageUsers/ManageUsers"));
const DashboardHome = lazy(() => import("../../Pages/dashboard/admin/DashboardHome"));
const ManageServices = lazy(() => import("../../Pages/dashboard/admin/ManageService/ManageServices"));
const MangeClients = lazy(() => import("../../Pages/dashboard/admin/ManageClients/MangeClients"));
const DashboardLayout = lazy(() => import("../../layout/DashboardLayout"));
const ManageProjects = lazy(() => import("../../Pages/dashboard/admin/ManageProject/ManageProjects"));
const DashboardProtector = lazy(() => import("@/Protector/DashboardProtector"));
const AddProject = lazy(() => import("@/Pages/dashboard/admin/ManageProject/AddProject"));
const AddService = lazy(() => import("@/Pages/dashboard/admin/ManageService/AddService"));
const ManageAttendance = lazy(() => import("@/Pages/dashboard/admin/ManageAttendance/ManageAttendance"));
const MonthlyPresents = lazy(() => import("@/Pages/dashboard/admin/ManageAttendance/MonthlyPresents"));
const LegalPolicy = lazy(() => import("@/Pages/PrivacyPolicy/LegalPolicy"));
const ResetPasswordPage = lazy(() => import("@/Pages/Auth/ResetPassword"));
const DProfile = lazy(() => import("@/Pages/dashboard/shared/DProfile"));
const SelfAttendance = lazy(() => import("@/Pages/dashboard/shared/SelfAttendance/SelfAttendance"));
const Leaderboard = lazy(() => import("@/Pages/dashboard/shared/Leaderboard"));
const AdminProtector = lazy(() => import("@/Protector/AdminProtector"));
const Loading = lazy(() => import("@/component/Loading/Loading"));
// const {Home} = lazy(() => import("@/Pages"));

const router = createBrowserRouter([
    {
        path: "/",
        element: <Suspense fallback={<Loading />}><Main /></Suspense>,
        errorElement: <Suspense fallback={<Loading />}><ErrorPage /></Suspense>,
        children: [
            {
                path: "/",
                element: <Suspense fallback={<><Loading /> Home Page</>}> <Home /></Suspense>
            },
            {
                path: "/home",
                element: <Suspense fallback={<><Loading /> Home Page</>}> <Home /></Suspense>
            },
            {
                path: "/contact",
                element: <Suspense fallback={<><Loading /> Contact Us Page</>}><ContactUs /></Suspense>
            },
            {
                path: "/projects",
                element: <Suspense fallback={<><Loading /> Projects Page</>}><Projects /></Suspense>
            },
            {
                path: "/services",
                element: <Suspense fallback={<><Loading /> Services Page</>}><Services /></Suspense>
            },
            {
                path: "/serviceDetails/:id",
                element: <Suspense fallback={<><Loading /> Service Details Page</>}><ServiceDetail /></Suspense>
            },
            {
                path: "/projects/:id",
                element: <Suspense fallback={<><Loading /> Project Details Page</>}><SpecificProject /></Suspense>
            },
            {
                path: "/aboutus",
                element: <Suspense fallback={<><Loading /> AboutUs Page</>}><AboutUs /></Suspense>
            },
            {
                path: "/privacy-policy",
                element: <Suspense fallback={<><Loading /> LegalPolicy Page</>}><LegalPolicy /></Suspense>
            }
        ]
    },
    {
        path: "/dashboard",
        element: <Suspense fallback={<Loading />}><DashboardProtector><DashboardLayout /></DashboardProtector></Suspense>,
        errorElement: <Suspense fallback={<Loading />}><ErrorPage /></Suspense>,
        children: [
            {
                path: '',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><DashboardHome /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'home',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><DashboardHome /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'profile',
                element: <Suspense fallback={<Loading />}><DashboardProtector><DProfile /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-projects',
                element: <Suspense fallback={<Loading />}><DashboardProtector><ManageProjects /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-projects/:access_id',
                element: <Suspense fallback={<Loading />}><DashboardProtector><ManageProjects /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-projects/tabManageProject/update/:id',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AddProject /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-service',
                element: <Suspense fallback={<Loading />}><DashboardProtector><ManageServices /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-service/:dynamic',
                element: <Suspense fallback={<Loading />}><DashboardProtector><ManageServices /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-service/tabManageService/update/:id',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AddService /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-client',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><MangeClients /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'manage-users/',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><ManageUsers /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'manage-users/:dynamic',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><ManageUsers /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'self-attendance',
                element: <Suspense fallback={<Loading />}><DashboardProtector><SelfAttendance /></DashboardProtector></Suspense>
            },
            {
                path: 'manage-attendance',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><ManageAttendance /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'manage-attendance/monthly',
                element: <Suspense fallback={<Loading />}><DashboardProtector><AdminProtector><MonthlyPresents /></AdminProtector></DashboardProtector></Suspense>
            },
            {
                path: 'leader-board',
                element: <Suspense fallback={<Loading />}><DashboardProtector><Leaderboard /></DashboardProtector></Suspense>
            },
            {
                path: "register-user",
                element: <Suspense fallback={<Loading />}><AdminProtector><SignUp /></AdminProtector></Suspense>
            },
        ]
    },
    {
        path: "/login",
        element: <Suspense fallback={<Loading />}><Login /></Suspense>
    },
    {
        path: "/reset-password/:token",
        element: <Suspense fallback={<Loading />}><ResetPasswordPage /></Suspense>
    },
    {
        path: "/reset-password",
        element: <Suspense fallback={<Loading />}><ResetPasswordPage /></Suspense>
    },
]);

export default router;
