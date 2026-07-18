const mongoose = require("mongoose");

const formSubmissionSchema = new mongoose.Schema(
    {
        formId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FormConfig",
            required: true
        },

        submittedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        responses: {
            type: Map,
            of: mongoose.Schema.Types.Mixed,
            required: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model("FormSubmission", formSubmissionSchema);