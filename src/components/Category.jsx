import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const { categorieOnlyData } = useContext(DataContext);
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    // Navigate to products page with the selected category
    navigate("/products", { state: { selectedCategory: category } });
  };

  return (
    <div className="bg-white py-12 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Categories</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {categorieOnlyData?.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryClick(category)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-purple-500 text-white font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:shadow-xl hover:from-red-600 hover:to-purple-600 hover:scale-105 active:scale-95"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Category;