import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useFormContext } from "../../../context/FormContext";
import { useAuthContext } from "../../../context/AuthContext";

import useDynamicForm from "../hooks/useDynamicForm";

import FormField from "./FormField";
import AddRemoveButtons from "./AddRemoveButtons";

import Card from "../../../shared/components/Card";
import Button from "../../../shared/components/Button";

import {getFormConfig, submitForm} from "../services/form.service";

const DynamicForm = () => {
    const navigate = useNavigate();

    const { logout } = useAuthContext();

    const [loading, setLoading] = useState(true);

    const {formConfig, setFormConfig} = useFormContext();

    useEffect(() => {
        const loadForm = async () => {

            try {
                const response = await getFormConfig();

                setFormConfig(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadForm();
    }, [setFormConfig]);


    const {register, handleSubmit, errors, isSubmitting, isValid, reset} = useDynamicForm(formConfig);

    const removeField = (fieldName) => {
        setFormConfig((previousConfig) => ({
            ...previousConfig,
            fields: previousConfig.fields.filter(
                (field) => field.name !== fieldName
            )
        }));
    };

    const handleLogout = () => {
        logout();

        navigate("/signin", {replace: true});
    };


    const onSubmit = async (data) => {
        try {
            const payload = {
                formId: formConfig._id,
                responses: data
            };

            const response = await submitForm(payload);

            alert(response.message);

            console.log(response);

            reset();
        } catch (error) {
            console.log(error);

            alert(error.response?.data?.message || "Submission failed.");
        }
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                Loading Form...
            </div>
        );
    }

    return (
        <div className="container py-5">
            <Card title={formConfig.title}>
                {/* Header */}
                <div className="d-flex justify-content-end mb-3">
                    <Button variant="danger" onClick={handleLogout}>
                        Logout
                    </Button>
                </div>

                {formConfig.description && (
                    <p className="text-muted">
                        {formConfig.description}
                    </p>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    {
                        formConfig.fields?.map((field) => (
                            <div key={field.name} className="border rounded p-3 mb-3">
                                <div className="d-flex justify-content-end mb-3">
                                    <Button type="button" variant="outline-danger" className="btn-sm" onClick={() => removeField(field.name)}>
                                        Remove
                                    </Button>
                                </div>

                                <FormField
                                    field={field}
                                    register={register}
                                    error={errors[field.name]}
                                />
                            </div>
                        ))
                    }

                    <div className="mt-4">
                        <Button type="submit" disabled={!isValid || isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </Button>
                    </div>
                </form>

                <hr />

                <AddRemoveButtons />
            </Card>
        </div>
    );
};

export default DynamicForm;