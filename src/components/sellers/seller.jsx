import React from "react";
import '../products/products.css'

const Seller = ({ title, price, stars, image }) => {
  return (
    <div className="product">
      <div className="product-top">
        <div className="product-heart">
          <i class="fa-regular fa-heart"></i>
        </div>
        <img src={image} alt="" />
        <div></div>
      </div>
      <div className="blur-line"></div>

      <div className="product-bottom">
        <p className="product-title">{title}</p>

        <div className="prices">
          <p className="price-product">${price}.00</p>
          <button className="add-btn">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
          <p className="star-product">
            <i class="fa-solid fa-star"></i>
            {stars}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Seller;
