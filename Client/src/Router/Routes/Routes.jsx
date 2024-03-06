import { createBrowserRouter } from "react-router-dom";
import Main from "../../Layout/Main";
import { Home, ServiceDetails } from "../../Pages";
import ProjectDetails from "../../Pages/ProjectDetails/ProjectDetails";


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
                path: "/projects/:id",
                element: <ProjectDetails />
            },
            {
                path: "/serviceDetails",
                element: <ServiceDetails />
            }
        ]
    }
])

export default router;