import { createBrowserRouter } from "react-router-dom";
import Main from "../../Layout/Main";
import { Home, ServiceDetails } from "../../Pages";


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