import axios from "axios";
import environment from "./environment";

const axiosInstance = axios.create({
    baseURL: environment.API_URL,

    headers: {
        "Content-Type": "application/json"
    }
});

// Request
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Response
axiosInstance.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
        window.location.href = "/signin";
    }
    return Promise.reject(error);

});

export default axiosInstance;