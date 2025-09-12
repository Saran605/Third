import { imageUrlSuffix } from "../utilities/mainAPI";
import { Link } from "react-router";

export const Card = (data)=>{

    console.log(data)
    const {name,cloudinaryImageId,id} = data.data?.info;
    let urlId = "/product/:" + id ;
    console.log(urlId)

    return (
        <div className="bg-gray-50 w-full p-4 rounded-xl">
            <div>
                {/* <div className="h-[200px] overflow-hidden">
                    <img className="w-full" src={imageUrlSuffix+cloudinaryImageId}/>
                </div> */}
                <h1 className="cursor-pointer"><Link to={urlId}>{name}</Link></h1>
            </div>
        </div>
    )
}