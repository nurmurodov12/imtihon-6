import React from "react";
import banner from "../../image/banner.png";
import "./banner.css";

const Banner = () => {
  return (
    <div className="container banner">
      <div className="banner-left">
        <h1>Tech Heim</h1>
        <p>
          "Join the <span>digital revolution</span>"
        </p>
        <button>Explore More</button>
      </div>

      <div className="banner-right">
        <img src={banner} alt="" />
      </div>
    </div>
  );
};

export default Banner;
