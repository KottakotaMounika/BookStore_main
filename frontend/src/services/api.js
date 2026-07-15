import axios from "axios";

const API = axios.create({
  baseURL: "https://bookstore-ekib.onrender.com/api",
});

export default API;
