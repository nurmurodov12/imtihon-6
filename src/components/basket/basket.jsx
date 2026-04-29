import React from "react";
import "./basket.css";
import Basketproduct from "./basketproduct";

const Basket = ({ basketProductToBasket, setBasketProductToBasket }) => {

  function deleteProductToBasket(id) {
    const deleteProductState = basketProductToBasket.filter((val) => {
      return val.id !== id 
    })

    setBasketProductToBasket(deleteProductState)

  }
  

  return (
    <div className="container basket">
      <h1 className="basket-title">
        Your porduct the bascket<i class="fa-solid fa-angle-down"></i>
      </h1>

      {basketProductToBasket.length < 0 ? (
        <h1 className="product-number">Your basket is empty</h1>
      ) : (
        <h1 className="product-number">
          You have basket {basketProductToBasket.length}
        </h1>
      )}
      <div className="basket-product-container">
        {basketProductToBasket.map((val) => {
          return (
            <Basketproduct
              key={val.id}
              title={val.title}
              price={val.price}
              stars={val.stars}
              image={val.image}
              deleteProductToBasket={deleteProductToBasket}
              id={val.id}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Basket;
