import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // adjust if your backend uses a different prefix
});

export default api;
