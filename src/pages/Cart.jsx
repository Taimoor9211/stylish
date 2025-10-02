import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt, FaCheckCircle, FaShippingFast, FaBox } from "react-icons/fa";
import { MdDeliveryDining, MdPayment } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { LuNotebookText } from "react-icons/lu";
import { GiShoppingBag } from "react-icons/gi";
import { useUser } from "@clerk/clerk-react";

// Order Success Component
const OrderSuccess = ({ orderDetails, onContinueShopping }) => {
  const { items, deliveryInfo, total, orderNumber, estimatedDelivery } = orderDetails;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <FaCheckCircle className="text-green-500 text-6xl sm:text-7xl animate-bounce" />
              <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-75"></div>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Thank you for your purchase
          </p>
          <div className="bg-white inline-flex items-center gap-2 px-4 py-2 rounded-full shadow-lg border">
            <span className="text-sm font-semibold text-gray-600">Order #</span>
            <span className="text-lg font-bold text-green-600">{orderNumber}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary Card */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-green-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <FaBox className="text-green-500" />
              Order Summary
            </h2>
            
            <div className="space-y-4 mb-6">
              {items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-red-500 font-bold">${item.price}</span>
                      <span className="text-gray-500 text-sm">Qty: {item.quantity}</span>
                      {item.size && (
                        <span className="text-gray-500 text-sm">Size: {item.size}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Items Total</span>
                <span className="font-semibold">${items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Handling Fee</span>
                <span className="font-semibold">$5.00</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold border-t pt-3">
                <span>Total Paid</span>
                <span className="text-green-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Tracking Card */}
          <div className="space-y-6">
            {/* Delivery Info */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <FaShippingFast className="text-blue-500" />
                Delivery Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-500">Delivery Address</label>
                  <p className="text-gray-900 font-medium mt-1">
                    {deliveryInfo.fullName}<br />
                    {deliveryInfo.address}<br />
                    {deliveryInfo.city && `${deliveryInfo.city}, `}{deliveryInfo.state} {deliveryInfo.postcode}<br />
                    {deliveryInfo.country}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500">Contact</label>
                  <p className="text-gray-900 font-medium mt-1">{deliveryInfo.phone}</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <MdDeliveryDining className="text-yellow-500 text-xl" />
                    <div>
                      <p className="font-semibold text-yellow-800">Estimated Delivery</p>
                      <p className="text-yellow-700">{estimatedDelivery}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Tracking Progress */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <MdPayment className="text-purple-500" />
                Order Status
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-green-600">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <FaCheckCircle className="text-white text-sm" />
                  </div>
                  <div>
                    <p className="font-semibold">Order Confirmed</p>
                    <p className="text-sm text-gray-500">Your order has been received</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-semibold">Processing</p>
                    <p className="text-sm">We're preparing your order</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-semibold">Shipped</p>
                    <p className="text-sm">On its way to you</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <p className="font-semibold">Delivered</p>
                    <p className="text-sm">Expected by {estimatedDelivery}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-12 space-y-4 sm:space-y-0 sm:flex sm:justify-center sm:gap-4">
          <button
            onClick={onContinueShopping}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => window.print()}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            Print Receipt
          </button>
        </div>

        {/* Support Info */}
        <div className="text-center mt-8 p-6 bg-white rounded-2xl shadow-lg border">
          <p className="text-gray-600 mb-2">
            Need help with your order?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm">
            <span className="text-blue-600 font-semibold">support@example.com</span>
            <span className="text-gray-400">|</span>
            <span className="text-blue-600 font-semibold">1-800-ORDER-NOW</span>
            <span className="text-gray-400">|</span>
            <span className="text-blue-600 font-semibold">Live Chat</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Cart = ({ location, getLocation }) => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
    clearCart,
  } = useCart();

  const navigate = useNavigate();
  const { user } = useUser();
  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: user?.fullName || "",
    address: "",
    state: "",
    postcode: "",
    country: "",
    phone: "",
    city: "",
  });
  const [promoCode, setPromoCode] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const itemsTotal = getTotalPrice();
  const handlingCharge = 5;
  const grandTotal = itemsTotal + handlingCharge;

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setDeliveryInfo((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleQuantityChange = (cartId, change) => {
    const item = cartItems.find((item) => item.cartId === cartId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(cartId, newQuantity);
      }
    }
  };

  const handleRemoveItem = (cartId) => {
    removeFromCart(cartId);
  };

  const handleSubmitOrder = () => {
    if (
      !deliveryInfo.fullName ||
      !deliveryInfo.address ||
      !deliveryInfo.phone
    ) {
      alert("Please fill in all required delivery information");
      return;
    }

    // Generate order details
    const orderNumber = `ORD-${Date.now()}`;
    const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const orderData = {
      items: cartItems,
      deliveryInfo,
      total: grandTotal,
      orderNumber,
      estimatedDelivery,
      orderDate: new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setOrderDetails(orderData);
    setOrderPlaced(true);

    // Clear cart after successful order
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  const handleApplyPromo = () => {
    if (promoCode.trim() === "") {
      alert("Please enter a promo code");
      return;
    }
    // Add promo code logic here
    alert(`Promo code ${promoCode} applied!`);
    setPromoCode("");
  };

  const handleContinueShopping = () => {
    setOrderPlaced(false);
    setOrderDetails(null);
    navigate("/products");
  };

  // Auto-fill location data when available
  useEffect(() => {
    if (location) {
      setDeliveryInfo((prev) => ({
        ...prev,
        address: `${location.house_number || ""} ${location.road || ""}, ${
          location.city || location.town || location.village || ""
        }`.trim(),
        state: location.state || "",
        postcode: location.postcode || "",
        country: location.country || "",
        city: location.city || location.town || location.village || "",
      }));
    }
  }, [location]);

  // Auto-fill user data
  useEffect(() => {
    if (user?.fullName) {
      setDeliveryInfo((prev) => ({
        ...prev,
        fullName: user.fullName,
      }));
    }
  }, [user]);

  // Show order success page if order is placed
  if (orderPlaced && orderDetails) {
    return <OrderSuccess orderDetails={orderDetails} onContinueShopping={handleContinueShopping} />;
  }

  // Empty Cart SVG Icon
  const EmptyCartIcon = () => (
    <svg 
      className="w-48 h-48 text-gray-300 mx-auto" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={1} 
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
      />
    </svg>
  );

  return (
    <div className="mt-4 sm:mt-6 lg:mt-10 px-3 sm:px-4 lg:px-0 max-w-6xl mx-auto mb-5">
      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Left Column - Cart Items & Delivery Info */}
          <div className="xl:col-span-2 space-y-4 sm:space-y-6">
            {/* Cart Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
              <h1 className="font-bold text-xl sm:text-2xl lg:text-3xl">
                My Cart ({getTotalItems()} {getTotalItems() === 1 ? "item" : "items"})
              </h1>
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-700 font-semibold text-sm sm:text-base px-3 py-1 sm:px-0 sm:py-0 border border-red-200 sm:border-none rounded sm:rounded-none"
              >
                Clear Cart
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3 sm:space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartId}
                  className="bg-gray-100 p-3 sm:p-4 lg:p-5 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
                >
                  {/* Product Information */}
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 w-full sm:flex-1">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h1 className="font-semibold text-sm sm:text-base line-clamp-2 break-words">
                        {item.title}
                      </h1>
                      <p className="text-red-500 font-semibold text-base sm:text-lg mt-1">
                        ${item.price}
                      </p>
                      {item.size && (
                        <p className="text-gray-600 text-xs sm:text-sm mt-1">
                          Size: {item.size}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls and Actions */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2 sm:gap-4">
                    {/* Quantity Controls */}
                    <div className="bg-red-500 text-white flex gap-2 sm:gap-3 p-1 sm:p-2 rounded-md items-center">
                      <button
                        onClick={() => handleQuantityChange(item.cartId, -1)}
                        className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center cursor-pointer hover:bg-red-600 rounded text-xs sm:text-base"
                      >
                        -
                      </button>
                      <span className="min-w-6 sm:min-w-8 text-center text-sm sm:text-base">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.cartId, 1)}
                        className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center cursor-pointer hover:bg-red-600 rounded text-xs sm:text-base"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right min-w-16 sm:min-w-20">
                      <p className="font-semibold text-sm sm:text-base">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Remove Item Button */}
                    <button
                      onClick={() => handleRemoveItem(item.cartId)}
                      className="hover:bg-white/60 transition-all rounded-full p-2 sm:p-3 hover:shadow-xl ml-1 sm:ml-2"
                    >
                      <FaRegTrashAlt className="text-red-500 text-lg sm:text-xl cursor-pointer" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Information Form */}
            <div className="bg-gray-100 rounded-md p-4 sm:p-5 lg:p-6 space-y-3 sm:space-y-4">
              <h1 className="font-bold text-xl sm:text-2xl">Delivery Info</h1>

              <div className="flex flex-col space-y-1">
                <label htmlFor="fullName" className="font-semibold text-sm sm:text-base">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm sm:text-base"
                  id="fullName"
                  value={deliveryInfo.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label htmlFor="address" className="font-semibold text-sm sm:text-base">
                  Address *
                </label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm sm:text-base"
                  id="address"
                  value={deliveryInfo.address}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row w-full gap-3 sm:gap-4">
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="city" className="font-semibold text-sm sm:text-base">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your city"
                    className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
                    id="city"
                    value={deliveryInfo.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="state" className="font-semibold text-sm sm:text-base">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your state"
                    className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
                    id="state"
                    value={deliveryInfo.state}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row w-full gap-3 sm:gap-4">
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="postcode" className="font-semibold text-sm sm:text-base">
                    PostCode
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your postcode"
                    className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
                    id="postcode"
                    value={deliveryInfo.postcode}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="country" className="font-semibold text-sm sm:text-base">
                    Country
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your country"
                    className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
                    id="country"
                    value={deliveryInfo.country}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label htmlFor="phone" className="font-semibold text-sm sm:text-base">
                  Phone No *
                </label>
                <input
                  type="tel"
                  placeholder="Enter your Number"
                  className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm sm:text-base"
                  id="phone"
                  value={deliveryInfo.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="flex items-center justify-center w-full text-gray-500 font-semibold text-sm sm:text-base py-2">
                --------- OR ---------
              </div>

              <div className="flex justify-center">
                <button
                  onClick={getLocation}
                  className="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-red-600 transition-colors font-semibold text-sm sm:text-base w-full sm:w-auto"
                >
                  Detect Location
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="bg-white border border-gray-200 shadow-lg rounded-md p-4 sm:p-5 lg:p-6 h-max sticky top-2 sm:top-4">
            <h1 className="text-gray-800 font-bold text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4">
              Order Summary
            </h1>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 sm:gap-2 items-center text-gray-700 text-sm sm:text-base">
                  <LuNotebookText className="text-base sm:text-lg" /> Items total
                </h1>
                <p className="text-sm sm:text-base">${itemsTotal.toFixed(2)}</p>
              </div>

              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 sm:gap-2 items-center text-gray-700 text-sm sm:text-base">
                  <MdDeliveryDining className="text-base sm:text-lg" /> Delivery Charge
                </h1>
                <p className="text-green-600 font-semibold text-sm sm:text-base">
                  <span className="text-gray-500 line-through mr-1 sm:mr-2">$25</span>{" "}
                  FREE
                </p>
              </div>

              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 sm:gap-2 items-center text-gray-700 text-sm sm:text-base">
                  <GiShoppingBag className="text-base sm:text-lg" /> Handling Charge
                </h1>
                <p className="font-semibold text-sm sm:text-base">${handlingCharge.toFixed(2)}</p>
              </div>

              <hr className="my-3 sm:my-4 border-gray-300" />

              <div className="flex justify-between items-center text-base sm:text-lg lg:text-xl font-bold">
                <h1>Grand total</h1>
                <p>${grandTotal.toFixed(2)}</p>
              </div>
            </div>

            {/* Promo Code Section */}
            <div className="mt-4 sm:mt-6">
              <h1 className="font-semibold text-gray-700 mb-2 sm:mb-3 text-sm sm:text-base">
                Apply Promo Code
              </h1>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="p-2 sm:p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 flex-1 text-sm sm:text-base"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button
                  onClick={handleApplyPromo}
                  className="bg-gray-800 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-md hover:bg-gray-900 transition-colors text-sm sm:text-base whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleSubmitOrder}
              className="bg-red-500 text-white px-3 py-2 sm:py-3 rounded-md w-full cursor-pointer mt-4 sm:mt-6 font-semibold hover:bg-red-600 transition-colors text-sm sm:text-base"
            >
              Proceed to Checkout
            </button>

            {/* Continue Shopping */}
            <button
              onClick={() => navigate("/products")}
              className="bg-white text-gray-700 border border-gray-300 px-3 py-2 sm:py-3 rounded-md w-full cursor-pointer mt-2 sm:mt-3 font-semibold hover:bg-gray-50 transition-colors text-sm sm:text-base"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        // Empty Cart State
        <div className="flex flex-col gap-4 sm:gap-6 justify-center items-center h-[50vh] sm:h-[60vh] lg:h-[70vh] text-center px-4">
          <h1 className="text-red-500/80 font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Oh no! Your cart is empty
          </h1>
          <EmptyCartIcon />
          <button
            onClick={() => navigate("/products")}
            className="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md cursor-pointer font-semibold hover:bg-red-600 transition-colors text-sm sm:text-base w-full max-w-xs"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;