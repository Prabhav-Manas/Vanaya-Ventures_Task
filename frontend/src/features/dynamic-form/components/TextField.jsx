import Input from "../../../shared/components/Input";

const TextField = ({field, register, error,}) => {
    return (
        <Input
            id={field.name}
            type={field.type}
            name={field.name}
            label={field.label}
            placeholder={field.placeholder}
            register={register}
            error={error}
        />
    );
};

export default TextField;