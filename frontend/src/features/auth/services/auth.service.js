import axiosInstance from "../../../config/axiosInstance";

export const signUp = async (payload) => {
    const response = await axiosInstance.post("/auth/signup", payload);

    return response.data;
};


export const signIn = async (payload) => {
    const response = await axiosInstance.post("/auth/signin", payload);

    return response.data;
};


export const logout = () => {
    localStorage.removeItem("user");

    localStorage.removeItem("accessToken");
};