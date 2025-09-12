import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { dynamicProductsURLPrefix } from "../../utilities/mainAPI";

const Productlist = (data)=>{

    console.log(data)
    let {name,price,id} = data?.data?.card?.info

    return(
        <div className="flex gap-5">
            <h1>{name}</h1>
            <p>Price:{price}</p>
        </div>
    )
}


const SingleProductPage = ()=>{

    const [productData, setProductData] = useState([])
    let params = useParams();
    let {productId} = params;
    console.log(productId.slice(1))
    let fetchURL = dynamicProductsURLPrefix + productId.slice(1)
    useEffect(()=>{
        singlrProductFetch();
    },[])

    const singlrProductFetch = async ()=>{
        const fetchA = await fetch(fetchURL);
        const dataA = await fetchA.json();
        let {itemCards} = dataA?.data?.cards[4]?.groupedCard.cardGroupMap.REGULAR.cards[1].card.card
        setProductData(itemCards)
    }


    

    return (
        <div>
            <h1>Single Product Page</h1>
            <div>
                {
                    productData.map((val,index) => <Productlist key={val?.card?.info?.id} data={val}/>)
                }
            </div>
        </div>
    )

}

export default SingleProductPage;