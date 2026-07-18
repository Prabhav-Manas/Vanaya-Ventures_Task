import { createContext, useContext, useState } from "react";

const FormContext = createContext();

export const FormProvider = ({ children }) => {
    const [formConfig, setFormConfig] = useState({
        title: "",
        description: "",
        fields: []
    });

    return (
        <FormContext.Provider value={{formConfig, setFormConfig}}>
            {children}
        </FormContext.Provider>
    );
};

export const useFormContext = () => {
    const context = useContext(FormContext);

    if (!context) {
        throw new Error("useFormContext must be used inside FormProvider.");
    }

    return context;
};