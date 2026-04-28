import React from "react";
import "./discount.css";

const Dicsountcard = ({ discount, image, title, oldprice, newprice }) => {
  return (
    <div className="discount-card">
      <div className="discount-card-top">
        <img src={image} alt="" />
        <div>
          <p>-{discount}%</p>
        </div>
      </div>

      <div className="discount-card-bottom">
        {
            title.length > 45 ? <p className="title">{title.slice(0,45)}...</p> : <p className="title">{title}</p>
        }

        <div>
          <p className="old-price">${oldprice}</p>
          <p className="new-price">${newprice}</p>
        </div>
      </div>
    </div>
  );
};

export default Dicsountcard;
