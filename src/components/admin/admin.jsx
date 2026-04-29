import React, { useEffect } from "react";
import "./admin.css";
import { useState } from "react";

const Admin = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false)

  const [productTitle, setProductTitle] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStars, setProductStars] = useState("");
  const [productImage, setProductImage] = useState("");

  useEffect(() => {
    const adminData = async () => {
      setLoading(true)
      const response = await fetch(
        "https://69c558688a5b6e2dec2c41b6.mockapi.io/imtihon",
      );
      const responseJson = await response.json();
      setData(responseJson);
      setLoading(false)
    };
    adminData();
  }, []);

  const addNewProduct = async (e) => {
    e.preventDefault();
    const newObj = {
      title: productTitle,
      price: productPrice,
      stars: productStars,
      image: productImage,
    };

    fetch("https://69c558688a5b6e2dec2c41b6.mockapi.io/imtihon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newObj),
    });
    setProductImage("");
    setProductTitle("");
    setProductPrice("");
    setProductStars("");
  };
  const deleteProduct = async (id) => {
    fetch(`https://69c558688a5b6e2dec2c41b6.mockapi.io/imtihon/${id}`, {
      method: "DELETE",
    });

    setData(data.filter((val) => val.id !== id))
  };

  return (
    <div className="container admin">
      <div>
        <h1 className="admin-title">Add new Product</h1>
        <form className="form-admin" onSubmit={addNewProduct}>
          <input
            type="text"
            value={productTitle}
            placeholder="Enter title"
            onChange={(e) => setProductTitle(e.target.value)}
          />
          <br />
          <input
            type="text"
            value={productPrice}
            placeholder="Enter price"
            onChange={(e) => setProductPrice(e.target.value)}
          />
          <br />
          <input
            type="text"
            value={productStars}
            placeholder="Enter stars"
            onChange={(e) => setProductStars(e.target.value)}
          />
          <br />
          <input
            type="text"
            value={productImage}
            placeholder="Enter image"
            onChange={(e) => setProductImage(e.target.value)}
          />
          <br />
          <button>Add</button>
        </form>
      </div>

      <div className="admin-products">
        {loading ? <h1>Loading...</h1> : ""}
        {data.map((val) => {
          return (
            <div className="admin-product">
              <h2 className="admin-title-product">{val.title}</h2>
              <p className="admin-price">${val.price}.00</p>
              <i id="delete"
                class="fa-solid fa-trash"
                onClick={() => deleteProduct(val.id)}
              ></i>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Admin;
