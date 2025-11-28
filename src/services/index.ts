import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: "https://licor-back.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Ocorreu um erro ao processar a requisição";

    toast.error(errorMessage);

    return Promise.reject(error);
  }
);

export default api;
