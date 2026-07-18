import { Link } from "react-router-dom";

import Card from "../../../shared/components/Card";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";

import useAuth from "../hooks/useAuth";
import signUpValidationSchema from "../validations/signUp.validation";

import { signUp } from "../services/auth.service";

const SignUp = () => {
    const {register, handleSubmit, onSubmit, errors, apiError, isSubmitting, isValid} = useAuth({
        validationSchema: signUpValidationSchema,
        service: signUp,
        redirectTo: "/signin",
        onSuccess: (response) => {
            alert(response.message || "Registration successful.");
        }
    });

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <Card title="Create Account">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Input
                                id="fullName"
                                label="Full Name"
                                name="fullName"
                                placeholder="Enter your full name"
                                register={register}
                                error={errors.fullName}
                            />

                            <Input
                                id="email"
                                type="email"
                                label="Email"
                                name="email"
                                placeholder="Enter your email"
                                register={register}
                                error={errors.email}
                            />

                            <Input
                                id="password"
                                type="password"
                                label="Password"
                                name="password"
                                placeholder="Enter password"
                                register={register}
                                error={errors.password}
                            />

                            <Input
                                id="confirmPassword"
                                type="password"
                                label="Confirm Password"
                                name="confirmPassword"
                                placeholder="Confirm password"
                                register={register}
                                error={errors.confirmPassword}
                            />

                            {apiError && (
                                <div className="alert alert-danger">
                                    {apiError}
                                </div>
                            )}

                            <div className="d-grid">
                                <Button type="submit" disabled={!isValid || isSubmitting}>
                                    {isSubmitting ? "Creating Account..." : "Sign Up"}
                                </Button>
                            </div>
                        </form>

                        <div className="text-center mt-4">
                            Already have an account?

                            {" "}

                            <Link to="/signin">
                                Sign In
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SignUp;