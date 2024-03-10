import { createBrowserRouter } from "react-router-dom";
import { Home, ServiceDetails } from "../../Pages";
import Main from "../../Layout/Main";
import Layout from "../../layout/Layout";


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
                path: "/serviceDetails",
                element: <ServiceDetails />
            }
        ]
    }
])

export default router;