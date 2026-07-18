import ErrorMessage from "../../features/dynamic-form/components/ErrorMessage";

const Input = ({
    id,
    type = "text",
    label,
    placeholder,
    register,
    name,
    error,
}) => {
    return (
        <div className="mb-3">
            {label && (
                <label
                    htmlFor={id}
                    className="form-label fw-semibold"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                type={type}
                placeholder={placeholder}
                className={`form-control ${
                    error ? "is-invalid" : ""
                }`}
                {...register(name)}
            />

            <ErrorMessage error={error} />
        </div>
    );
};

export default Input;