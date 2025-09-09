import { imageUrlSuffix } from "../utilities/mainAPI"

export const Card = (data)=>{

    console.log(data)
    const valA = data.data?.info?.name;  


    return (
        <div className="bg-gray-50 w-60">
            <div>
                <h1>{valA}</h1>
            </div>
        </div>
    )
}