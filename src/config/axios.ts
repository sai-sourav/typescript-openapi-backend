import axios, { AxiosInstance } from "axios";

import https from "https";

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.API_BASE_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  httpsAgent: httpsAgent,
});

export default axiosInstance;
