import React, { useContext, useState } from "react";
import "./card.css";
import all_product from "./Assets/all_product";
import { ShopContaxt } from "../context .jsx/Cartcontext";

function Card({ product }) {
  const {AddToCart} = useContext(ShopContaxt)
  return (
    <div className="card">
      <div className="card-img">
        <img style={{width:'160px'}} src={product.image} alt={product.name} />
      </div>
      <div className="card-info">
        <h3>{product.name}</h3>
        <p> Price:{product.new_price}</p>
       <del><p>Old Price :{product.old_price}</p></del> 
        <button onClick={() => AddToCart(product.id)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default Card;
