import React from "react";
import { Link } from "react-router-dom";

const Card = (props) => {
  return (
    <Link to={`/products/${props.idx + 1}`} className="card">
      <img className="image" src={props.image} alt="" />
      <h1 className="title">{props.title}</h1>
      <h3 className="price">{props.price}</h3>
    </Link>
  );
};

export default Card;
