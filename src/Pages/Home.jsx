import React from "react";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home">
      Home
      <button
        onClick={() => {
          navigate("/products");
        }}
      >
        Products
      </button>
    </div>
  );
};

export default Home;
