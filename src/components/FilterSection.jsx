import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";

const FilterSection = ({
  onMobileClose,
  search,
  setSearch,
  category,
  brand,
  priceRange,
  setPriceRange,
  handleBrandChange,
  handleCategoryChange,
  handleResetFilters,
}) => {
  const { categorieOnlyData, brandOnlyData } = useContext(DataContext);

  const handlePriceRangeChange = (e) => {
    const value = Number(e.target.value);
    setPriceRange([0, value]);
  };

  const handleReset = () => {
    handleResetFilters();
    if (onMobileClose) onMobileClose();
  };

  return (
    <div className="bg-gray-50 lg:bg-gray-100 mt-0 lg:mt-10 p-4 sm:p-6 lg:p-4 rounded-none lg:rounded-md h-max lg:sticky lg:top-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-3 sm:p-2 w-full rounded-lg border-gray-300 border text-sm sm:text-base text-black placeholder-gray-500"
      />

      {/* Category */}
      <h1 className="mt-4 sm:mt-5 lg:mt-5 font-semibold text-lg sm:text-xl">
        Category
      </h1>
      <div className="flex flex-col gap-2 mt-2 sm:mt-3 max-h-[200px] sm:max-h-none overflow-y-auto">
        {categorieOnlyData?.map((item, index) => (
          <div key={index} className="flex gap-2 sm:gap-3 items-center py-1">
            <input
              type="radio"
              name="category"
              checked={category === item}
              value={item}
              onChange={handleCategoryChange}
              className="w-4 h-4 sm:w-5 sm:h-5"
            />
            <button className="cursor-pointer uppercase text-sm sm:text-base text-left hover:text-red-500 transition-colors">
              {item}
            </button>
          </div>
        ))}
      </div>

      {/* Brand */}
      <h1 className="mt-4 sm:mt-5 lg:mt-5 font-semibold text-lg sm:text-xl">
        Brand
      </h1>
      <select
        value={brand}
        onChange={handleBrandChange}
        className="bg-white w-full p-3 sm:p-2 border-gray-300 border rounded-lg mt-2 sm:mt-3 text-sm sm:text-base text-black"
      >
        {brandOnlyData?.map((item, index) => (
          <option key={index} value={item} className="cursor-pointer uppercase">
            {item}
          </option>
        ))}
      </select>

      {/* Price Range */}
      <h1 className="mt-4 sm:mt-5 lg:mt-5 font-semibold text-lg sm:text-xl">
        Price Range
      </h1>
      <div className="flex flex-col gap-2 mt-2 sm:mt-3">
        <label className="text-sm sm:text-base">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input
          type="range"
          min="0"
          max="5000"
          step="100"
          className="w-full"
          value={priceRange[1]}
          onChange={handlePriceRangeChange}
        />
        <div className="flex justify-between text-xs sm:text-sm text-gray-600">
          <span>$0</span>
          <span>$5000</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 sm:mt-5">
        <button
          onClick={handleReset}
          className="bg-red-500 text-white rounded-lg px-4 sm:px-3 py-3 sm:py-2 flex-1 cursor-pointer text-sm sm:text-base font-semibold hover:bg-gray-400 transition-colors"
        >
          Reset Filters
        </button>
        <button
          onClick={onMobileClose}
          className="bg-red-500 text-white rounded-lg px-4 sm:px-3 py-3 sm:py-2 flex-1 cursor-pointer text-sm sm:text-base font-semibold hover:bg-red-600 transition-colors lg:hidden"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );s
};

export default FilterSection;