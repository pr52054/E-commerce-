import React, { useContext } from "react"
import './Cart.css'
import { ShopContaxt } from "../context .jsx/Cartcontext.jsx"
import Card from "../components/Card"

export default function Cart (){
    const {Carts} = useContext(ShopContaxt)
    return(
        <div  className="cart">
            {
                Carts.map((Product, index)=>{
                    return <Card key={index} product={Product}/>
                })
            }
    
        </div>
    )
}