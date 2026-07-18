const TextAreaField = ({field, register, error}) => {
    return (
        <div className="mb-3">
            <label htmlFor={field.name} className="form-label">
                {field.label}
                {
                    field.required && (
                        <span className="text-danger">
                            {" "}*
                        </span>
                    )
                }
            </label>

            <textarea
                id={field.name}
                rows={4}
                className={`form-control ${error ? "is-invalid" : ""}`}
                placeholder={field.placeholder}
                defaultValue={field.defaultValue}
                {...register(field.name)}
            />

            {
                error && (
                    <div className="invalid-feedback">
                        {error.message}
                    </div>
                )
            }
        </div>
    );
};

export default TextAreaField;