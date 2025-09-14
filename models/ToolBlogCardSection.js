const mongoose = require("mongoose");

const toolBlogCardSectionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    images: [String]
}, { timestamps: true });

module.exports = mongoose.model("ToolBlogCardSection", toolBlogCardSectionSchema);
