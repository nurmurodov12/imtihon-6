import React from "react";

const Product = ({id, title, price, stars, image, basketProducts }) => {
  function addProductToBasketProduct() {
    const obj = {
      id: id,
      title: title,
      price: price,
      stars: stars,
      image: image,

    };

    basketProducts(obj);
  }

  return (
    <div className="product">
      <div className="product-top">
        <div className="product-heart">
          <i class="fa-regular fa-heart"></i>
        </div>
        <img src={image} alt="" />
        <div></div>
        <div>
          <div className="black"></div>
          <div className="wheat"></div>
          <div className="blue"></div>
          <p className="plus">+</p>
        </div>
      </div>
      <div className="blur-line"></div>

      <div className="product-bottom">
        <p className="product-title">{title}</p>

        <div className="prices">
          
          <p className="price-product">${price}.00</p>
          <button className="add-btn" onClick={addProductToBasketProduct}>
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

export default Product;
