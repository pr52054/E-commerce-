import React from "react";
import "./Home.css";
import banner from "../components/Assets/banner_mens.png";
import modal from "../components/Assets/modal img.jpg";
import all from "../components/Assets/all_product";
import Card from "../components/Card";

export default function Home() {
  return (
    <div>
      <div className="banner">
        <img src={banner} alt="Home Banner" />
      </div>
      <div className="h1">  <h1>Welcome to Home Page</h1>
      </div>
    

      <div class="banner2">
        <div class="banner-content">
          <h2 class="discount-text">FLAT 40% OFF</h2>
          <p class="timer-text">12 Hours 20 Mins sales</p>
          < p className="explore-button">Buy now</p>
        </div>
        <div class="banner-image">
          <img src={modal} alt="Modal"  />
        
        </div>
      </div>
        <h2 style={{ textAlign: "center", margin: "30px 0" }}>All Products</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "100px",
          padding: "20px",
        }}
      >
        {all.map((item) => (
          <Card key={item.id} product={item} />
        ))}
      </div>
      

    </div>


  );
}
