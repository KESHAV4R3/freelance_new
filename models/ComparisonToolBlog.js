const mongoose = require("mongoose");

const comparisonToolBlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    head1: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    images: [String]
}, { timestamps: true });

module.exports = mongoose.model("ComparisonToolBlog", comparisonToolBlogSchema);
