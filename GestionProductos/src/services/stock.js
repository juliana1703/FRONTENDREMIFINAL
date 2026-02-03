import axios from "axios";

const API_URL = "http://localhost:5073/api/stocks"; 


export const getStocks = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error obteniendo stocks:", error);
    throw error;
  }
};