import axios from "axios";
import { getAccessToken } from "@/lib/auth";

const apiClient = axios.create({
  // API call sites include /api in their paths; Next.js proxies that prefix.
  baseURL: "",
  withCredentials: true,
  timeout: 10000,
});

/**
 * REQUEST INTERCEPTOR
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => Promise.reject(error)
);


apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized – please login again");
    }
    return Promise.reject(error);
  }
);

export default apiClient;
