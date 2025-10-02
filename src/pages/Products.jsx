import { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductCard from "../components/ProductCard";
import { FiFilter } from "react-icons/fi";
import Pagination from "../components/Pagination";
import { useLocation } from "react-router-dom";

const Products = () => {
  const { data, fetchAllProducts } = useContext(DataContext);
  const location = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProducts();
    window.scrollTo(0, 0);
  }, []);

  // Handle category selection from navigation (Home page categories)
  useEffect(() => {
    if (location.state?.selectedCategory) {
      setCategory(location.state.selectedCategory);
      setPage(1);
    }
  }, [location.state]);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
    setPage(1);
  };

  const filteredData = data?.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;
    const matchesBrand = brand === "All" || item.brand === brand;
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  const dynamicPageCount = Math.ceil(filteredData.length / 8);

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
  };

  // Loading Spinner Component
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-[300px] sm:h-[350px] md:h-[400px]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-500 border-t-transparent mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Loading amazing products...</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 mb-6 sm:mb-8 lg:mb-10">
        {/* Page Header with Category Info */}
        <div className="flex justify-between items-center mt-6 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {category === "All" ? "All Products" : `${category} Products`}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Showing {filteredData?.length || 0} of {data?.length} products
            </p>
          </div>
          
          {/* Clear Category Filter */}
          {category !== "All" && (
            <button
              onClick={() => setCategory("All")}
              className="text-red-500 hover:text-red-700 font-semibold text-sm px-4 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
            >
              Show All Categories
            </button>
          )}
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden flex justify-between items-center mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            <FiFilter className="w-5 h-5" />
            Filters
          </button>
        </div>

        {data?.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
            {/* Filter Section - Mobile Drawer */}
            <div
              className={`lg:w-1/4 ${showFilters ? "block" : "hidden lg:block"} fixed lg:static top-0 left-0 w-full h-full lg:h-auto bg-white z-50 lg:z-auto overflow-y-auto lg:overflow-visible`}
            >
              {/* Mobile Header */}
              <div className="lg:hidden flex justify-between items-center p-4 border-b bg-white sticky top-0">
                <h2 className="text-lg font-bold">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-2xl font-bold text-gray-500"
                >
                  ×
                </button>
              </div>

              <FilterSection
                onMobileClose={() => setShowFilters(false)}
                search={search}
                setSearch={setSearch}
                category={category}
                brand={brand}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                handleBrandChange={handleBrandChange}
                handleCategoryChange={handleCategoryChange}
                handleResetFilters={handleResetFilters}
              />
            </div>

            {/* Overlay for mobile */}
            {showFilters && (
              <div
                className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setShowFilters(false)}
              />
            )}

            {/* Products Grid */}
            <div className="lg:w-3/4">
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
                {filteredData.length > 0 ? (
                  filteredData.slice((page - 1) * 8, page * 8).map((product, index) => (
                    <ProductCard key={index} product={product} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-lg text-gray-500">
                      No products found matching your filters.
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>

              <Pagination 
                page={page} 
                pageHandler={pageHandler} 
                dynamicPageCount={dynamicPageCount} 
              />
            </div>
          </div>
        ) : (
          <LoadingSpinner />
        )}
      </div>
    </div>
  );
};

export default Products;