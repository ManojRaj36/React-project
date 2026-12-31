const mongoose = require("mongoose");

const contactEnquirySchema = new mongoose.Schema({
    enquiryId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        maxlength: 254
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        maxlength: 30
    },
    service: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    message: {
        type: String,
        required: true,
        trim: true,
        minlength: 10,
        maxlength: 2000
    },
    status: {
        type: String,
        enum: ["new", "contacted", "closed"],
        default: "new"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("ContactEnquiry", contactEnquirySchema);
