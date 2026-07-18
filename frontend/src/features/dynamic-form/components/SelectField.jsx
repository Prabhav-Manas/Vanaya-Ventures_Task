import ErrorMessage from "./ErrorMessage";

const SelectField = ({field, register, error}) => {
    const {name, label, placeholder, options = []} = field;

    return (
        <div className="mb-3">
            <label htmlFor={name} className="form-label fw-semibold">
                {label}
            </label>

            <select
                id={name}
                className={`form-select ${error ? "is-invalid" : ""}`}
                {...register(name)}
            >
                <option value="">
                    {placeholder || "Select an option"}
                </option>

                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>

            <ErrorMessage error={error} />
        </div>
    );
};

export default SelectField;