import axios, { AxiosHeaders, AxiosInstance } from "axios";

import https from "https";
import { getRequestContext } from "../shared/context";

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

axiosInstance.interceptors.request.use((config) => {
  const context = getRequestContext();

  if (!context) {
    return config;
  }

  const headers = AxiosHeaders.from(config.headers);

  for (const [name, value] of Object.entries(context.headers)) {
    if (value !== undefined) {
      headers.set(name, value);
    }
  }

  config.headers = headers;
  return config;
});

export default axiosInstance;
