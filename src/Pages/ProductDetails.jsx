import React, { useContext } from "react";

import { ProductData } from "../Contexts/ProductDataContext";

import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const productData = useContext(ProductData);

  const { id } = useParams();
  
  let selectedProduct = ''
  if(productData.length>0){
    selectedProduct = productData.find((elem) => {
    return elem.id == id;
  });
    console.log(selectedProduct);
  }

  return (
    <div className="productDet">
      <img src={selectedProduct.image} alt="" />
      <h1>{selectedProduct.title}</h1>
      <h3>{selectedProduct.price}</h3>
    </div>
  );
};

export default ProductDetails;
