import * as Yup from "yup";

const yupSchemaBuilder = (fields = []) => {
    const schema = {};

    fields.forEach((field) => {
        const {
            type,
            name,
            label,
            required,
            minLength,
            maxLength,
            min,
            max,
            pattern,
            validationMessage
        } = field;

        let validator;

        switch (type) {
            case "number":
                validator = Yup.number()
                    .transform((value, originalValue) =>
                        originalValue === "" ? undefined : value
                    )
                    .typeError(`${label} must be a valid number`);

                if (required) {
                    validator = validator.required(`${label} is required`);
                }

                if (min !== null && min !== undefined) {
                    validator = validator.min(min, `${label} must be at least ${min}`);
                }

                if (max !== null && max !== undefined) {
                    validator = validator.max(max, `${label} cannot exceed ${max}`);
                }

                break;

            case "email":

                validator = Yup.string().email("Please enter a valid email address");

                if (required) {
                    validator = validator.required(`${label} is required`);
                }

                break;

            case "checkbox":

                validator = Yup.boolean();

                if (required) {
                    validator = validator.oneOf([true], `${label} is required`);
                }

                break;

            default:

                validator = Yup.string();

                if (required) {
                    validator = validator.required(`${label} is required`);
                }

                if (minLength) {
                    validator = validator.min(minLength, `${label} must contain at least ${minLength} characters`);
                }

                if (maxLength) {
                    validator = validator.max(maxLength, `${label} cannot exceed ${maxLength} characters`);
                }

                if (pattern) {
                    validator = validator.matches(
                        new RegExp(pattern),
                        validationMessage ||
                        `${label} format is invalid`
                    );
                }
        }

        schema[name] = validator;
    });

    return Yup.object().shape(schema);
};

export default yupSchemaBuilder;