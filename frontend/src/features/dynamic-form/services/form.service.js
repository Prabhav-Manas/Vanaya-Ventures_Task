import axiosInstance from "../../../config/axiosInstance";

export const getFormConfig = async () => {
    const response = await axiosInstance.get("/forms/config");

    return response.data;
};


export const submitForm = async (payload) => {
    const response = await axiosInstance.post("/forms/submit", payload);

    return response.data;
};