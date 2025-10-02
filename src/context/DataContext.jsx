import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://fakestoreapiserver.reactbd.org/api/products"
      );
      setData(response.data.data || response.data);
    } catch (error) {
      setError("Error fetching products");
      console.error("Error fetching products: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const getuniqueCategories = (data, property) => {
    if (!data || data.length === 0) return ["All"];

    let newVAL = data.map((curElem) => {
      return curElem[property];
    });
    return (newVAL = ["All", ...new Set(newVAL)]);
  };

  const categorieOnlyData = getuniqueCategories(data, "category");

  const brandOnlyData = getuniqueCategories(data, "brand");

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        fetchAllProducts,
        categorieOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
