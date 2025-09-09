import React from "react";
import ReactDom from "react-dom/client"
import HomePage from "./components/HomePage";

const App = () => {
    

    return(
        <div>
            <h1>It's Working</h1>
            <HomePage/>
        </div>
    )

}


const rootId = document.getElementById("rootId");

const root = ReactDom.createRoot(rootId)

root.render(<App/>)