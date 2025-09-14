const StickyBannerCardOfferSection = require("../models/StickyBannerCardOfferSection");

// Create a new Sticky Banner Card Offer
exports.createStickyBannerCardOffer = async (req, res) => {
    try {
        const { title, benefits } = req.body;

        if (!title) {
            return res.status(400).json({ success: false, message: "Title is required" });
        }

        const offer = new StickyBannerCardOfferSection({
            title,
            benefits: benefits ? (Array.isArray(benefits) ? benefits : [benefits]) : []
        });

        await offer.save();

        res.status(201).json({ success: true, data: offer, id: offer._id });
    } catch (error) {
        console.error("❌ Error in createStickyBannerCardOffer:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get all offers
exports.getAllStickyBannerCardOffers = async (req, res) => {
    try {
        const offers = await StickyBannerCardOfferSection.find();
        res.status(200).json({ success: true, data: offers });
    } catch (error) {
        console.error("❌ Error in getAllStickyBannerCardOffers:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get single offer by ID
exports.getStickyBannerCardOfferById = async (req, res) => {
    try {
        const offer = await StickyBannerCardOfferSection.findById(req.params.id);
        if (!offer) {
            return res.status(404).json({ success: false, message: "Offer not found" });
        }
        res.status(200).json({ success: true, data: offer });
    } catch (error) {
        console.error("❌ Error in getStickyBannerCardOfferById:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update offer
exports.updateStickyBannerCardOffer = async (req, res) => {
    try {
        const { title, benefits } = req.body;

        const updatedOffer = await StickyBannerCardOfferSection.findByIdAndUpdate(
            req.params.id,
            {
                title,
                benefits: benefits ? (Array.isArray(benefits) ? benefits : [benefits]) : []
            },
            { new: true, runValidators: true }
        );

        if (!updatedOffer) {
            return res.status(404).json({ success: false, message: "Offer not found" });
        }

        res.status(200).json({ success: true, data: updatedOffer });
    } catch (error) {
        console.error("❌ Error in updateStickyBannerCardOffer:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Delete offer
exports.deleteStickyBannerCardOffer = async (req, res) => {
    try {
        const deletedOffer = await StickyBannerCardOfferSection.findByIdAndDelete(req.params.id);

        if (!deletedOffer) {
            return res.status(404).json({ success: false, message: "Offer not found" });
        }

        res.status(200).json({ success: true, message: "Offer deleted successfully" });
    } catch (error) {
        console.error("❌ Error in deleteStickyBannerCardOffer:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
