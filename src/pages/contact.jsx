import React from "react";
import "./contact.css";
import profile from "../components/Assets/download.jpeg";
export default function Contact() {

return (
    <div className="contact-form"> 
    <img src={profile} alt="Profile" style={{width:'50px', height:'50px', borderRadius:'50%', margin:'auto'}}/>
      <h2> Contact Us </h2>
      <p>We would love to hear from you! Please fill out the form below to get in touch.</p>
      <input type="text" placeholder=" Your Name " />
      <input type="email" placeholder=" Your Email "/>
      <textarea placeholder="Your Message"></textarea>
      <button type="submit"> Send Message </button>
      </div>

)
}