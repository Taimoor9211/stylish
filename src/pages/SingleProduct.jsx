// components/SingleProduct.js
import axios from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import Loading from "../assets/loading4.webm";
import BreadCrums from "../components/BreadCrums";
import { IoCartOutline, IoHeartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const SingleProduct = () => {
  const param = useParams();
  const [singleProduct, setSingleProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  const getSingleProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `http://fakestoreapiserver.reactbd.org/api/products/${param._id}`
      );

      let product;
      if (res.data && res.data.product) {
        product = res.data.product;
      } else if (res.data) {
        product = res.data;
      } else {
        throw new Error("Invalid API response structure");
      }

      setSingleProduct(product);

      if (
        product.size &&
        Array.isArray(product.size) &&
        product.size.length > 0
      ) {
        setSelectedSize(product.size[0]);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      setError("Failed to load product. Please try again.");
      setSingleProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!singleProduct) return;

    addToCart(singleProduct, selectedSize, quantity);
    
    // Show success feedback
    alert(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart!`);
    
    // Optional: Reset quantity after adding to cart
    setQuantity(1);
  };

  useEffect(() => {
    getSingleProduct();
  }, [param._id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px] sm:h-[350px] md:h-[400px]">
        <video
          muted
          autoPlay
          loop
          className="w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px]"
        >
          <source src={Loading} type="video/webm" />
        </video>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="text-center">
          <p className="text-lg text-red-600 mb-4">{error}</p>
          <button
            onClick={getSingleProduct}
            className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!singleProduct) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-lg text-gray-500">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="px-4 pb-4 md:px-0">
      <BreadCrums title={singleProduct.title} />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="flex justify-center">
            <img
              src={singleProduct.image}
              alt={singleProduct.title}
              className="w-full max-w-md lg:max-w-lg h-auto object-contain rounded-lg shadow-lg"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                {singleProduct.title}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                <p className="text-3xl font-bold text-red-600">
                  ${singleProduct.price}
                </p>
                {singleProduct.oldPrice &&
                  singleProduct.oldPrice > singleProduct.price && (
                    <p className="text-xl text-gray-500 line-through">
                      ${singleProduct.oldPrice}
                    </p>
                  )}
              </div>

              {/* Discount */}
              {singleProduct.discountedPrice && (
                <p className="text-green-600 font-semibold mb-4">
                  Save $
                  {(
                    singleProduct.oldPrice - singleProduct.discountedPrice
                  ).toFixed(2)}
                  !
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {singleProduct.description || "No description available."}
              </p>
            </div>

            {/* Size Selection */}
            {singleProduct.size &&
              Array.isArray(singleProduct.size) &&
              singleProduct.size.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Size</h3>
                  <div className="flex gap-2 flex-wrap">
                    {singleProduct.size.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border rounded-lg transition-all ${
                          selectedSize === size
                            ? "border-red-500 bg-red-50 text-red-600 font-semibold"
                            : "border-gray-300 hover:border-red-300"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  -
                </button>
                <span className="text-lg font-semibold w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock */}
            <p
              className={`text-sm font-semibold ${
                singleProduct.stock > 10 ? "text-green-600" : "text-orange-600"
              }`}
            >
              {singleProduct.stock > 10
                ? "✓ In Stock"
                : `⚠ Only ${singleProduct.stock || 0} left`}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <IoCartOutline className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="w-12 h-12 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
                <IoHeartOutline className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Product Info */}
            <div className="border-t pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Category:</span>
                  <p className="font-semibold capitalize">
                    {singleProduct.category || "N/A"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Brand:</span>
                  <p className="font-semibold">
                    {singleProduct.brand || "N/A"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-semibold capitalize">
                    {singleProduct.type || "N/A"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">SKU:</span>
                  <p className="font-semibold">#{singleProduct._id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;