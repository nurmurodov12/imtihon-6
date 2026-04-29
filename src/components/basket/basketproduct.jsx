import React from "react";

const Basketproduct = ({
  title,
  price,
  stars,
  image,
  deleteProductToBasket,
  id
}) => {

  
  
  return (
    <div className="basket-product">
      <img src={image} alt="" />

      <div>
        <h1 className="title-product">{title}</h1>
        <p className="star-basket">
          <i class="fa-solid fa-star"></i> {stars}
        </p>
      </div>

      <div className="prices-basket">
        <i
          onClick={() => deleteProductToBasket(id)}
          class="fa-solid fa-trash"
        ></i>
        <h1>${price}</h1>
      </div>
    </div>
  );
};

export default Basketproduct;
