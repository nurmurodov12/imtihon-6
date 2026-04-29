import React from "react";
import Banner from "../banner/banner";
import Categoris from "../categoris/categoris";
import Discount from "./../discount/discount";
import Produts from "./../products/produts";
import Series from "../series/series";
import Selllers from "../sellers/selllers";
import Brands from "../brands/brands";
import Blog from "../blog/blog";

const Asosiy = ({ basketProducts }) => {
  return (
    <div>
      <Banner />
      <Categoris />
      <Discount />
      <Produts basketProducts={basketProducts} />
      <Series />
      <Selllers />
      <Brands />
      <Blog />
    </div>
  );
};

export default Asosiy;
