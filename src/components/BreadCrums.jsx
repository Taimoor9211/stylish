import React from "react";
import { useNavigate } from "react-router-dom";

const BreadCrums = ({ title }) => {
  const navigate = useNavigate();
  
  return (
    <div className="max-w-6xl mx-auto my-10">
      <h1 className="text-xl text-gray-700 font-semibold">
        <span 
          className="cursor-pointer hover:text-red-500 transition-colors" 
          onClick={() => navigate("/")}
        >
          Home
        </span>{" "}
        /{" "}
        <span 
          className="cursor-pointer hover:text-red-500 transition-colors" 
          onClick={() => navigate("/products")}
        >
          Products
        </span>{" "}
        / <span className="text-gray-900">{title}</span>
      </h1>
    </div>
  );
};

export default BreadCrums;