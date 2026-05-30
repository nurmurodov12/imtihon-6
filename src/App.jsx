import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Banner from "./components/banner/banner";
import Header from "./components/header/header";
import Asosiy from "./components/asosiy/asosiy";
import Product from "./components/products/product";
import Products from "./components/products/produts";
import Footer from "./components/footer/footer";
import Basket from "./components/basket/basket";
import { useState } from "react";
import Admin from "./components/admin/admin";

function App() {
  const [basketProductToBasket, setBasketProductToBasket] = useState([]);

  function basketProducts(product) {
    setBasketProductToBasket([...basketProductToBasket, product]);
  }

  return (
    <div className="">
      <BrowserRouter>
        <div className="app">
          <Header basketProductToBasket={basketProductToBasket} />
          <div className="main-content">
            <Routes>
              <Route
                path="/"
                element={<Asosiy basketProducts={basketProducts} />}
              />
              <Route
                path="/products"
                element={<Products basketProducts={basketProducts} />}
              />
              <Route
                path="/basket"
                element={
                  <Basket
                    basketProductToBasket={basketProductToBasket}
                    setBasketProductToBasket={setBasketProductToBasket}
                  />
                }
              />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
          <Footer className="footer"/>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
