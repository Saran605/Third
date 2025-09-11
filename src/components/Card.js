import { imageUrlSuffix } from "../utilities/mainAPI"

export const Card = (data)=>{

    console.log(data)
    const {name,cloudinaryImageId} = data.data?.info;


    return (
        <div className="bg-gray-50 w-full p-4 rounded-xl">
            <div>
                {/* <div className="h-[200px] overflow-hidden">
                    <img className="w-full" src={imageUrlSuffix+cloudinaryImageId}/>
                </div> */}
                <h1>{name}</h1>
            </div>
        </div>
    )
}