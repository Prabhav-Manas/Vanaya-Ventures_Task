import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuthContext } from "../../../context/AuthContext";

const useAuth = ({validationSchema, service, redirectTo, onSuccess}) => {
    const navigate = useNavigate();
    const { login } = useAuthContext();
    const [apiError, setApiError] = useState("");

    const {register, handleSubmit, reset, formState: {errors, isSubmitting, isValid}} = useForm({resolver: yupResolver(validationSchema), mode: "onChange"});

    const onSubmit = async (data) => {
        setApiError("");

        try {
            const response = await service(data);

            if (response.accessToken) {
                login(response.user, response.accessToken);
            }

            if (onSuccess) {
                onSuccess(response);
            }

            reset();

            navigate(redirectTo);
        } catch (error) {
            setApiError(error.response?.data?.message || error.message || "Something went wrong.");
        }
    };

    return {register, handleSubmit, onSubmit, errors, apiError, isSubmitting, isValid};
};

export default useAuth;