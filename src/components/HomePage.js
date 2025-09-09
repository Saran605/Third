import { useState,useEffect } from "react";
import primaryURL from "../utilities/mainAPI";
import { Card } from "./Card";

const HomePage = () => {

    const [primaryData, setPrimaryData] = useState([]);

    if(primaryData.length === 0){

    }

    console.log(primaryData)

    useEffect(()=>{
        fetchFunction();
    },[])

    const fetchFunction = async () => {
        const data = await fetch(primaryURL);
        const jsondata = await data.json();
        const extractedData = jsondata?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants

        setPrimaryData(extractedData);
        // console.log(jsondata?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants[0]?.info);
    }



    return (
        <div>
            <h1 >React Is a Single Page Application</h1>
            <div>
                {primaryData.map((val) => <Card key={val.info.id} data={val}/>)}
            </div>
        </div>
    )


}

export default HomePage;