import React, { useContext } from "react";
import { ProductData } from "../Contexts/ProductDataContext";
import Card from "../Components/Card";

const Product = () => {
  const productData = useContext(ProductData);
  return (
    <div className="cards">
      {productData.map((elem, idx) => {
        return (
          <Card
            idx={idx}
            image={elem.image}
            title={elem.title}
            price={elem.price}
          />
        );
      })}
    </div>
  );
};

export default Product;
