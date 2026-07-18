export const shouldShowField = (field, formValues) => {
    // No condition means always visible
    if (!field.visibleWhen) {
        return true;
    }

    const { field: dependentField, value } = field.visibleWhen;

    return formValues[dependentField] === value;
};


export const getVisibleFields = (formConfig, formValues) => {
    return formConfig.filter((field) =>
        shouldShowField(field, formValues)
    );
};


export const isFieldRequired = (field, formValues) => {
    if (!field.requiredWhen) {
        return false;
    }

    const { field: dependentField, value } = field.requiredWhen;

    return formValues[dependentField] === value;
};