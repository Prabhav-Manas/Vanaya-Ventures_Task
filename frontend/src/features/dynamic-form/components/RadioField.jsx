const RadioField = ({field, register, error}) => {
    return (
        <div className="mb-3">
            <label className="form-label d-block">
                {field.label}
                {
                    field.required && (
                        <span className="text-danger">
                            {" "}*
                        </span>
                    )
                }
            </label>

            {
                field.options?.map((option) => (
                    <div key={option} className="form-check">
                        <input
                            id={`${field.name}-${option}`}
                            type="radio"
                            value={option}
                            className={`form-check-input ${error ? "is-invalid" : ""}`}
                            {...register(field.name)}
                        />

                        <label htmlFor={`${field.name}-${option}`} className="form-check-label">
                            {option}
                        </label>
                    </div>
                ))
            }

            {
                error && (
                    <div className="text-danger mt-1">
                        {error.message}
                    </div>
                )
            }
        </div>
    );
};

export default RadioField;