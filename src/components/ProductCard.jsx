import React, { useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.size?.[0] || "One Size");

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    // Make sure we're passing the product and selected size correctly
    addToCart(product, selectedSize);
  };

  const handleProductClick = () => {
    navigate(`/products/${product._id}`);
  };

  // Ensure product.size exists and has items
  const availableSizes = product.size && product.size.length > 0 ? product.size : ["One Size"];

  return (
    <div className="border relative border-gray-200 rounded-lg sm:rounded-xl lg:rounded-2xl cursor-pointer hover:scale-[1.02] hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 p-2 sm:p-3 bg-white h-full flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        onClick={handleProductClick}
        className="bg-gray-100 aspect-square w-full rounded-md sm:rounded-lg object-contain p-2 sm:p-4 flex-shrink-0 cursor-pointer"
      />
      <div className="flex flex-col flex-grow mt-2 sm:mt-3">
        <h1 className="line-clamp-2 text-xs sm:text-sm lg:text-base font-medium sm:font-semibold leading-tight flex-grow">
          {product.title}
        </h1>

        {/* Size Selection */}
        {availableSizes.length > 0 && (
          <div className="my-2">
            <p className="text-xs text-gray-600 mb-1">Select Size:</p>
            <div className="flex flex-wrap gap-1">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`px-2 py-1 rounded text-xs font-medium transition duration-300 ${
                    selectedSize === size
                      ? "bg-red-500 text-white"
                      : "bg-gray-200 text-gray-800 hover:bg-red-100"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {/* Show selected size */}
            <p className="text-xs text-gray-500 mt-1">
              Selected: <span className="font-semibold">{selectedSize}</span>
            </p>
          </div>
        )}

        <p className="my-1 sm:my-2 text-sm sm:text-base lg:text-lg text-gray-800 font-bold">
          ${product.price}
        </p>
        <button 
          onClick={handleAddToCart}
          className="bg-red-500 hover:bg-red-600 px-2 sm:px-3 py-2 text-xs sm:text-sm lg:text-base rounded-md text-white w-full cursor-pointer flex gap-1 sm:gap-2 items-center justify-center font-semibold transition-colors duration-200 mt-auto"
        >
          <IoCartOutline className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;