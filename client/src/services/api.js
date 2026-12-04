
import axios from "axios";

const api = axios.create({
  baseURL: "https://multibot-backend-3du6.onrender.com/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;