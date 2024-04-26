import { createBrowserRouter } from "react-router-dom";
import { Home, ServiceDetails } from "../../Pages";
import ProjectDetails from "../../Pages/ProjectDetails/ProjectDetails";

import Layout from "../../layout/Layout";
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


const router = createBrowserRouter([
    {
        path: "/",
        element: <Main />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/loading",
                element: <Loading />
            },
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
    path:"/admin",
    element: <Login/>
},
{
    path:"/register-user",
    element: <SignUp/>
}
])

export default router;