import React from "react";
import logo from "../../image/logo.png";
import "./header.css";
import { Link } from "react-router-dom";

const Header = ({basketProductToBasket}) => {
  return (
    <div className="container">
      <div className="nav">
        <div className="logo">
          <img src={logo} alt="" />
        </div>

        <div className="nav-info">
          <ul>
            <Link to={"/"}>
              <li>
                <p>Home</p>
              </li>
            </Link>
            <Link to={"/products"}>
              <li>
                <p>Products</p>
              </li>
            </Link>
            <li>
              <a href="">Blog</a>
            </li>
            <li>
              <a href="">FAQ</a>
            </li>
            <li>
              <a href="">Contact Us</a>
            </li>
          </ul>
        </div>

        <div className="nav-contact">
          <div>
            <i className="fa-regular fa-heart"></i>
            <Link to={"/basket"} className="link">
              <i className="fa-solid fa-basket-shopping"></i> 
              {basketProductToBasket.length > 0 ? <p>{basketProductToBasket.length}</p> : ""}
            </Link>
          </div>
          <Link to={"/admin"}>
            <i className="fa-regular fa-user"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
