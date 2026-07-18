import { Link } from "react-router-dom";

import Card from "../../../shared/components/Card";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";

import useAuth from "../hooks/useAuth";

import signInValidationSchema from "../validations/signIn.validation";

import { signIn } from "../services/auth.service";

const SignIn = () => {
    const {register, handleSubmit, onSubmit, errors, apiError, isSubmitting, isValid} = useAuth({
        validationSchema: signInValidationSchema,
        service: signIn,
        redirectTo: "/dynamic-form"
    });

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <Card title="Sign In">
                        <form onSubmit={handleSubmit(onSubmit)}>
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
                                placeholder="Enter your password"
                                register={register}
                                error={errors.password}
                            />

                            {apiError && (
                                <div className="alert alert-danger">
                                    {apiError}
                                </div>

                            )}

                            <div className="d-grid">
                                <Button type="submit" disabled={!isValid || isSubmitting}>
                                    {isSubmitting ? "Signing In..." : "Sign In"}
                                </Button>
                            </div>
                        </form>

                        <div className="text-center mt-4">
                            Don't have an account?
                            {" "}

                            <Link to="/signup">
                                Sign Up
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SignIn;