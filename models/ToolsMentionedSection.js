const mongoose = require("mongoose");

const toolsMentionedSectionSchema = new mongoose.Schema({
    sectionHeading: {
        type: String,
        required: true
    },
    tipBulbText: {
        type: String,
        required: true
    },
    images: [{
        type: String,
        required: true
    }]
}, { timestamps: true });

module.exports = mongoose.model("ToolsMentionedSection", toolsMentionedSectionSchema);
