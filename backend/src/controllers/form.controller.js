const {
    getFormConfig,
    createFormConfig: createFormConfigService,
    getFormById,
    createFormSubmission
} = require("../services/form.service");

const validateFormResponses = require("../utils/validateFormResponses");


// Create Dynamic Form Configuration
const createFormConfig = async (req, res) => {
    try {
        const existingConfig = await getFormConfig();

        if (existingConfig) {
            return res.status(409).json({
                success: false,
                message: "Form configuration already exists."
            });
        }

        const formConfig = await createFormConfigService(req.body);

        return res.status(201).json({
            success: true,
            message: "Form configuration created successfully.",
            data: formConfig
        });
    } catch (error) {
        console.log(error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed.",
                errors: Object.values(error.errors).map((err) => ({
                    field: err.path,
                    message: err.message
                }))
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
};


// Fetch Dynamic Form Configuration
const fetchFormConfig = async (req, res) => {
    try {
        const formConfig = await getFormConfig();

        if (!formConfig) {
            return res.status(404).json({
                success: false,
                message: "Form configuration not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Form configuration fetched successfully.",
            data: formConfig
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
};


// Save Dynamic Form Submission
const submitForm = async (req, res) => {
    try {
        const {formId, responses} = req.body;

        if (!formId) {
            return res.status(400).json({
                success: false,
                message: "Form ID is required."
            });
        }

        if (!responses || typeof responses !== "object" || Array.isArray(responses)) {
            return res.status(400).json({
                success: false,
                message: "Responses must be a valid object."
            });
        }

        const formConfig = await getFormById(formId);

        if (!formConfig) {
            return res.status(404).json({
                success: false,
                message: "Form configuration not found."
            });
        }

        const validationErrors = validateFormResponses(formConfig.fields, responses);

        if (validationErrors.length) {
            return res.status(400).json({
                success: false,
                message: "Validation failed.",
                errors: validationErrors
            });
        }

        const submission = await createFormSubmission({
            formId,
            submittedBy: req.user.id,
            responses
        });

        return res.status(201).json({
            success: true,
            message: "Form submitted successfully.",
            data: {
                id: submission._id,
                formId: submission.formId,
                submittedBy: submission.submittedBy,
                createdAt: submission.createdAt
            }
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
};

module.exports = {createFormConfig, fetchFormConfig, submitForm};