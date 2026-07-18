import * as Yup from "yup";

const signUpValidationSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .required("Full Name is required")
        .min(3, "Full Name must be at least 3 characters")
        .max(50, "Full Name cannot exceed 50 characters"),

    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email is required"),

    password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters")
        .max(20, "Password cannot exceed 20 characters")
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).*$/,
            "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character."
        ),

    confirmPassword: Yup.string()
        .required("Confirm Password is required")
        .oneOf(
            [Yup.ref("password")],
            "Passwords do not match"
        )
});

export default signUpValidationSchema;