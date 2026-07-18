const FormConfig = require("../models/FormConfig");
const FormSubmission = require("../models/FormSubmission");

const createFormConfig = async (payload) => {
    return await FormConfig.create(payload);
};


const getFormConfig = async () => {
    return await FormConfig.findOne().lean();
};


const getFormById = async (formId) => {
    return await FormConfig.findById(formId).lean();
};


const createFormSubmission = async (payload) => {
    return await FormSubmission.create(payload);
};


const getAllSubmissions = async () => {
    return await FormSubmission
        .find()
        .populate("submittedBy", "fullName email")
        .populate("formId", "title")
        .lean();
};

module.exports = {createFormConfig, getFormConfig, getFormById, createFormSubmission, getAllSubmissions};