import TextField from "./TextField";
import SelectField from "./SelectField";
import CheckboxField from "./CheckboxField";
import TextAreaField from "./TextAreaField";
import RadioField from "./RadioField";

const FormField = ({field, register, error}) => {
    switch (field.type) {
        case "text":
        case "email":
        case "password":
        case "number":
        case "date":
            return (
                <TextField
                    field={field}
                    register={register}
                    error={error}
                />
            );

        case "textarea":
            return (
                <TextAreaField
                    field={field}
                    register={register}
                    error={error}
                />
            );

        case "select":
            return (
                <SelectField
                    field={field}
                    register={register}
                    error={error}
                />
            );

        case "radio":
            return (
                <RadioField
                    field={field}
                    register={register}
                    error={error}
                />
            );

        case "checkbox":
            return (
                <CheckboxField
                    field={field}
                    register={register}
                    error={error}
                />
            );

        default:
            return (
                <div className="alert alert-danger">
                    Unsupported field type: <strong>{field.type}</strong>
                </div>
            );
    }
};

export default FormField;