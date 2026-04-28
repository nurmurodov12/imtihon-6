import React, { useEffect, useState } from "react";
import "./products.css";
import Product from "./product";

const Products = ({basketProducts}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dataApi = async () => {
      setLoading(true);
      const response = await fetch(
        "https://69c558688a5b6e2dec2c41b6.mockapi.io/imtihon",
      );
      const responseJson = await response.json();
      setData(responseJson);
      setLoading(false);
    };

    dataApi();
  }, []);

  return (
    <div className="container products">
      <div className="subtitle">
        <h1>New Products</h1>
        <button>
          View all <i class="fa-solid fa-angle-right"></i>
        </button>
      </div>

      {loading ? <h1>Loading...</h1> : ""}
      <div className="products-container">
        {data.map((val) => {
          return (
            <Product
              key={val.id}
              id={val.id}
              title={val.title}
              price={val.price}
              stars={val.stars}
              image={val.image}
              basketProducts={basketProducts}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Products;
