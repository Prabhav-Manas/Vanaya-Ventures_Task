import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import buildInitialValues from "../utils/buildInitialValues";
import yupSchemaBuilder from "../validations/yupSchemaBuilder";

const useDynamicForm = (formConfig) => {
    const fields = useMemo(() => {
        return Array.isArray(formConfig?.fields) ? formConfig.fields : [];
    }, [formConfig]);


    const defaultValues = useMemo(() => {
        return buildInitialValues(fields);
    }, [fields]);


    const validationSchema = useMemo(() => {
        return yupSchemaBuilder(fields);
    }, [fields]);


    const {
        register,
        handleSubmit,
        watch,
        reset,
        setValue,
        getValues,
        trigger,
        control,
        formState: {
            errors,
            isValid,
            isSubmitting,
            touchedFields,
            dirtyFields
        }
    } = useForm({
        defaultValues,
        resolver: yupResolver(validationSchema),
        mode: "onChange",
        reValidateMode: "onChange"
    });


    useEffect(() => {
        reset(defaultValues);
    }, [defaultValues, reset]);

    return {
        register,
        handleSubmit,
        watch,
        reset,
        setValue,
        getValues,
        trigger,
        control,
        errors,
        isValid,
        isSubmitting,
        touchedFields,
        dirtyFields
    };
};

export default useDynamicForm;