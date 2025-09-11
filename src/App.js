import React from "react";
import ReactDom from "react-dom/client";
import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import {createBrowserRouter, RouterProvider, Outlet} from "react-router";
import { About } from "./components/About/About";

const App = () => {

    return(
        <div>
            <Navbar/>
            <h1>It's Working</h1>
            <Outlet/>
            
        </div>
    )

}

const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            {
                path: "/about",
                element: <About/>  
            },
            {
                path: "/",
                element: <HomePage/>
            }
        ]
    }
    
])



const rootId = document.getElementById("rootId");

const root = ReactDom.createRoot(rootId)

root.render(<RouterProvider router={router} />)