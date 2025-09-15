import React from "react";
import all_product from "./Assets/all_product";
import Card from "./Card";
import "./Product.css";
import menbanner from "../components/Assets/banner_mens.png";
import womenbanner from "../components/Assets/banner_women.png";
import kidbanner from "../components/Assets/banner_kids.png";


const ProductCard = ({ category }) => {
  let banner;

  if(category === "men"){
    banner = menbanner;
  } else if(category === "women"){
    banner = womenbanner;

  }else if(category === "kid"){
    banner = kidbanner  ;

  }
  
  
  
  return (
    <div> <img src={banner}  alt={`${category} banner`}  style={{width:'100%', marginBottom:'20px'}}/>

    <div className="product-card" style={{display:'flex', flexWrap:'wrap', width:'96%'}}>
      {
        all_product.map((item) => {
          if (item.category === category) {
            return (
              <Card key={item.id} product={item} />
            );
          }
          return null;
        })
      }
    </div>
    </div>
  );
}

export default ProductCard;


