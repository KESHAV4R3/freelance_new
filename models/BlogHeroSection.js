const mongoose = require("mongoose");

const blogHeroSectionSchema = new mongoose.Schema({
    heading: {
        type: String,
        required: true
    },
    heroBody: {
        type: String,
        required: true
    },
    primaryButtonCTCText: {
        type: String,
        required: true
    },
    primaryButtonCTClink: {
        type: String,
        required: true
    },
    SecondaryButtonCTCText: {
        type: String,
        required: true
    },
    SecondaryButtonCTClink: {
        type: String,
        required: true
    },
    images: [{
        type: String,
        required: true
    }]
}, { timestamps: true });

module.exports = mongoose.model("BlogHeroSection", blogHeroSectionSchema);
const