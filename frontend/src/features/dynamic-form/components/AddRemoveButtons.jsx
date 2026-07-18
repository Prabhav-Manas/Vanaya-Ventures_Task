import { useFormContext } from "../../../context/FormContext";
import Button from "../../../shared/components/Button";

const AddRemoveButtons = () => {
    const {formConfig, setFormConfig} = useFormContext();

    const addField = (type) => {
        const label = prompt(`Enter ${type} field label`);

        if (!label || !label.trim()) {
            return;
        }

        let options = [];

        if (type === "select" || type === "radio") {
            const optionsInput = prompt("Enter options separated by commas\n\nExample:\nHR, IT, Finance");

            options = optionsInput ? optionsInput.split(",").map(option => option.trim()).filter(Boolean) : [];
        }

        const timestamp = Date.now();

        const fieldName = label.trim().toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "");

        const newField = {
            type,
            label,
            name: `${fieldName}_${timestamp}`,
            defaultValue: "",
            placeholder: `Enter ${label}`,
            required: false,
            options,
            minLength: null,
            maxLength: null,
            min: null,
            max: null,
            pattern: "",
            validationMessage: ""
        };

        setFormConfig((previous) => ({
            ...previous,
            fields: [
                ...(previous.fields || []),
                newField
            ]
        }));
    };

    return (
        <div className="d-flex flex-wrap gap-2 mt-4">
            <Button variant="outline-primary" onClick={() => addField("text")}>
                + Text
            </Button>

            <Button variant="outline-primary" onClick={() => addField("email")}>
                + Email
            </Button>

            <Button variant="outline-primary" onClick={() => addField("number")}>
                + Number
            </Button>

            <Button variant="outline-primary" onClick={() => addField("textarea")}>
                + Textarea
            </Button>

            <Button variant="outline-primary" onClick={() => addField("select")}>
                + Select
            </Button>

            <Button variant="outline-primary" onClick={() => addField("radio")}>
                + Radio
            </Button>

            <Button variant="outline-primary" onClick={() => addField("checkbox")}>
                + Checkbox
            </Button>
        </div>
    );
};

export default AddRemoveButtons;