const express = require("express");
const router = express.Router();
const {
    createStickyBannerCardOffer,
    getAllStickyBannerCardOffers,
    getStickyBannerCardOfferById,
    updateStickyBannerCardOffer,
    deleteStickyBannerCardOffer
} = require("../controller/stickyBannerCardOfferController");

// POST - Create new offer
router.post("/", createStickyBannerCardOffer);

// GET - Get all offers
router.get("/", getAllStickyBannerCardOffers);

// GET - Get offer by ID
router.get("/:id", getStickyBannerCardOfferById);

// PUT - Update offer by ID
router.put("/:id", updateStickyBannerCardOffer);

// DELETE - Delete offer by ID
router.delete("/:id", deleteStickyBannerCardOffer);

module.exports = router;
