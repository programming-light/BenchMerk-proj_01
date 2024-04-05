import { createBrowserRouter } from "react-router-dom";
import { Home, ServiceDetails } from "../../Pages";
import ProjectDetails from "../../Pages/ProjectDetails/ProjectDetails";
import Main from "../../Layout/Main";
import Layout from "../../layout/Layout";
import Projects from "../../Pages/ProjectDetails/Projects";
import BlogProject from "../../Pages/ProjectDetails/BlogProject";
import SpecificProject from "../../Pages/ProjectDetails/SpecificProject";
import ContactUs from "../../Pages/ContactUs/ContactUs";


const router = createBrowserRouter([
    {
        path:"/",
        element: <Main />,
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
            // {
            //     path: "/projects/:id",
            //     element: <ProjectDetails />
            // },
            {
                path: "/projects/:id",
                element: <SpecificProject />
            },
            {
                path: "/serviceDetails",
                element: <ServiceDetails />
            }
        ]
    }
])

export default router;