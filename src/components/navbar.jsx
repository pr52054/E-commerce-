import React from "react";
import './navbar.css';
import { MdOutlineAddShoppingCart } from "react-icons/md"
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <nav className="navbar">
                <h2>Cooda.Com</h2>

                <div className="search">
                    <input type="text" placeholder="Search for products" />
                    <button type="submit">Search</button>
                </div>

                <ul className="nav-links">

                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/About">About </Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>


                </ul>



                <select className="lang">

                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="es">Spanish</option>

                </select>

                <div className="cart">
                    <h3>Add to Cart</h3>
                    <ul>
                        <li>
                           <Link to ="/Cart">
                           <MdOutlineAddShoppingCart style={{ fontSize: '40px', marginLeft: '-15px', cursor: 'pointer' }} />
                           </Link> 
                        </li>
                    </ul>
                </div>

            </nav>

            <nav className="nav2" >
                <ul>

                    <li><Link to="/men">Men</Link></li>
                    <li><Link to="/women">Women</Link></li>
                    <li><Link to="/kid">Kids</Link></li>
                </ul>

            </nav>
        </div>




    );
}
export default Navbar;     
