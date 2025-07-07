import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8000", // ou ton backend
  withCredentials: true,            // 🔥 très important
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default axiosClient;
