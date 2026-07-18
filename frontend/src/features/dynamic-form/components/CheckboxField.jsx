import React from "react";
import ErrorMessage from "./ErrorMessage";

const CheckboxField = ({field, register, error}) => {
    const {name, label} = field;

    return (
        <div className="mb-3 form-check">
            <input
                id={name}
                type="checkbox"
                className={`form-check-input ${error ? "is-invalid" : ""}`}
                {...register(name)}
            />

            <label htmlFor={name} className="form-check-label">
                {label}
            </label>

        <ErrorMessage error={error} />
        </div>
    );
};

export default CheckboxField;