const formConfig = [
    {
        id: 1,
        type: "text",
        name: "fullName",
        label: "Full Name",
        placeholder: "Enter your full name",
        defaultValue: "",
        validation: {
            required: true,
            minLength: 3,
            maxLength: 50
        }
    },
    {
        id: 2,
        type: "email",
        name: "email",
        label: "Email",
        placeholder: "Enter your email",
        defaultValue: "",
        validation: {
            required: true,
            email: true
        }
    },
    {
        id: 3,
        type: "password",
        name: "password",
        label: "Password",
        placeholder: "Enter password",
        defaultValue: "",
        validation: {
            required: true,
            minLength: 8,
            maxLength: 20,
            pattern:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).*$/
        }
    },
    {
        id: 4,
        type: "number",
        name: "age",
        label: "Age",
        placeholder: "Enter your age",
        defaultValue: "",
        validation: {
            required: true,
            min: 18,
            max: 60
        }
    },
    {
        id: 5,
        type: "select",
        name: "country",
        label: "Country",
        defaultValue: "",
        options: [
            {
                label: "Select Country",
                value: ""
            },
            {
                label: "India",
                value: "India"
            },
            {
                label: "United States",
                value: "USA"
            },
            {
                label: "Canada",
                value: "Canada"
            }
        ],
        validation: {
            required: true
        }
    },
    {
        id: 6,
        type: "checkbox",
        name: "acceptTerms",
        label: "I accept Terms & Conditions",
        defaultValue: false,
        validation: {
            required: true
        }
    }
];

export default formConfig;