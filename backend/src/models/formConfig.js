const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            required: true,
            trim: true,
            enum: [
                "text",
                "email",
                "password",
                "number",
                "textarea",
                "select",
                "checkbox",
                "radio",
                "date"
            ]
        },

        label: {
            type: String,
            required: true,
            trim: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        defaultValue: {
            type: mongoose.Schema.Types.Mixed,
            default: ""
        },

        placeholder: {
            type: String,
            default: ""
        },

        required: {
            type: Boolean,
            default: false
        },

        options: {
            type: [String],
            default: []
        },

        minLength: {
            type: Number,
            default: null
        },

        maxLength: {
            type: Number,
            default: null
        },

        min: {
            type: Number,
            default: null
        },

        max: {
            type: Number,
            default: null
        },

        pattern: {
            type: String,
            default: ""
        },

        validationMessage: {
            type: String,
            default: ""
        }
    },
    {
        _id: false
    }
);

const formConfigSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        fields: {
            type: [fieldSchema],
            default: []
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model("FormConfig", formConfigSchema);