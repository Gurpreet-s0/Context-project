import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import ProductDataContext from "./Contexts/ProductDataContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <ProductDataContext>
    <BrowserRouter> 
      <App />
    </BrowserRouter>
  </ProductDataContext>, 
);
