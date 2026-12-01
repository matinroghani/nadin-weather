import axios from "axios";

const axiosInstance = axios.create({
  timeout: 10_000,
  headers: {
    Accept: "application/json",
  },
});

export default axiosInstance;
