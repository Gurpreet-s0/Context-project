import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
export const ProductData = createContext();
const ProductDataContext = (props) => {
  const [productData, setproductData] = useState([]);
  async function getData() {
    const response = await axios.get("https://fakestoreapi.com/products");
    setproductData(response.data);
    // console.log(response.data)
  }
  useEffect(function () {
    getData();
  }, []);

  return (
    <div>
      <ProductData.Provider value={productData}>
        {props.children}
      </ProductData.Provider>
    </div>
  );
};

export default ProductDataContext;
