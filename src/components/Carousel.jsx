import React, { useContext, useEffect } from "react";
import { DataContext } from "../context/DataContext.jsx";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";

const Carousel = () => {
  const { fetchAllProducts, data } = useContext(DataContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (fetchAllProducts) {
      fetchAllProducts();
    }
  }, [fetchAllProducts]);

  const SamplePrevArrow = (props) => {
    const { onClick } = props;
    const isSmallScreen = window.innerWidth < 640;

    if (isSmallScreen) return null;

    return (
      <button 
        onClick={onClick}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-10 bg-red-500 text-white p-2 sm:p-3 rounded-full hover:bg-red-600 transition-all shadow-lg"
      >
        <AiOutlineArrowLeft className="text-lg sm:text-xl" />
      </button>
    );
  };

  const SampleNextArrow = (props) => {
    const { onClick } = props;
    const isSmallScreen = window.innerWidth < 640;

    if (isSmallScreen) return null;

    return (
      <button 
        onClick={onClick}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-10 bg-red-500 text-white p-2 sm:p-3 rounded-full hover:bg-red-600 transition-all shadow-lg"
      >
        <AiOutlineArrowRight className="text-lg sm:text-xl" />
      </button>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  // Handle Shop Now button click
  const handleShopNow = (productId) => {
    navigate(`/products/${productId}`);
  };

  // Loading state
  if (!data) {
    return (
      <div className="flex justify-center items-center h-64 sm:h-80 md:h-96 bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-white mx-auto mb-3 sm:mb-4"></div>
          <p className="text-sm sm:text-base">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="carousel-container relative">
      <Slider {...settings}>
        {data.slice(0, 7).map((item, index) => (
          <div key={index} className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
            <div className="flex flex-col-reverse md:flex-row gap-6 sm:gap-8 justify-center items-center min-h-[400px] sm:min-h-[500px] md:min-h-[600px] px-4 sm:px-6 md:px-8 py-8 sm:py-12">
              {/* Text Content - Comes first on mobile */}
              <div className="text-white space-y-4 sm:space-y-6 max-w-full md:max-w-lg text-center md:text-left px-4 sm:px-0 order-1 md:order-1">
                <h3 className="text-red-400 font-semibold text-xs sm:text-sm tracking-wider">
                  Enhance your personality with modern clothing and present yourself in the best style!
                </h3>
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight line-clamp-2 sm:line-clamp-3">
                  {item.title}
                </h1>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base line-clamp-2 sm:line-clamp-3">
                  {item.description}
                </p>
                
                {/* Price Display */}
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  {item.discountedPrice ? (
                    <>
                      <span className="text-lg sm:text-xl font-bold text-gray-200">
                        ${item.discountedPrice}
                      </span>
                      <span className="text-lg sm:text-xl font-bold line-through text-gray-400 text-sm">
                        ${item.price}
                      </span>
                      <span className="bg-gray-500/20 text-gray-200 px-2 py-1 rounded text-xs font-semibold border border-gray-500/30">
                        SAVE ${(item.price - item.discountedPrice).toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg sm:text-xl font-bold text-red-400">
                      ${item.price}
                    </span>
                  )}
                </div>

                <button 
                  onClick={() => handleShopNow(item._id)}
                  className="bg-gradient-to-r from-red-500 to-purple-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm sm:text-base"
                >
                  Shop Now
                </button>
              </div>
              
              {/* Image - Comes second on mobile */}
              <div className="flex justify-center order-2 md:order-2">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-white/20 hover:scale-105 transition-all duration-500 shadow-2xl shadow-red-500/30 cursor-pointer" 
                  onClick={() => handleShopNow(item._id)}
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;