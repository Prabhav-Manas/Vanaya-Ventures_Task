const validateFormResponses = (fields, responses) => {
    const errors = [];

    for (const field of fields) {
        const value = responses[field.name];

        if (field.required && (value === undefined || value === null || value === "")){
            errors.push({
                field: field.name,
                message: `${field.label} is required.`
            });
            continue;
        }

        if (value === undefined || value === null || value === "") {
            continue;
        }

        if (field.minLength && value.length < field.minLength){
            errors.push({
                field: field.name,
                message: `${field.label} must be at least ${field.minLength} characters.`
            });
        }

        if (field.maxLength && value.length > field.maxLength){
            errors.push({
                field: field.name,
                message: `${field.label} cannot exceed ${field.maxLength} characters.`
            });
        }

        if (field.type === "number"){
            if (isNaN(value)) {
                errors.push({
                    field: field.name,
                    message: `${field.label} must be a valid number.`
                });
            }

            if (field.min !== null && Number(value) < field.min){
                errors.push({
                    field: field.name,
                    message: `${field.label} must be at least ${field.min}.`
                });
            }

            if (field.max !== null && Number(value) > field.max){
                errors.push({
                    field: field.name,
                    message: `${field.label} cannot exceed ${field.max}.`
                });
            }
        }

        if (field.type === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                errors.push({
                    field: field.name,
                    message: "Invalid email address."
                });
            }
        }

        if (field.pattern) {
            const regex = new RegExp(field.pattern);

            if (!regex.test(value)) {
                errors.push({
                    field: field.name,
                    message: field.validationMessage || `${field.label} is invalid.`
                });
            }
        }

        if (["select", "radio"].includes(field.type)){
            if (!field.options.includes(value)){
                errors.push({
                    field: field.name,
                    message: `Invalid ${field.label}.`
                });
            }
        }
    }

    return errors;
};

module.exports = validateFormResponses;