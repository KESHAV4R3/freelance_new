const mongoose = require("mongoose");

const stickyBannerCardOfferSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    benefits: [String]
}, { timestamps: true });

module.exports = mongoose.model("StickyBannerCardOfferSection", stickyBannerCardOfferSchema);
