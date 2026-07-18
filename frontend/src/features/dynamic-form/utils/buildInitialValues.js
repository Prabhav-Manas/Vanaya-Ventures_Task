const buildInitialValues = (fields = []) => {
    return fields.reduce((initialValues, field) => {
        initialValues[field.name] = field.defaultValue ?? "";

        return initialValues;
    }, {});
};

export default buildInitialValues;