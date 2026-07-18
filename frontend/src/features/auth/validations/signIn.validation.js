import * as Yup from "yup";

const signInValidationSchema = Yup.object({
    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email is required"),

    password: Yup.string()
        .required("Password is required")
});

export default signInValidationSchema;