const express = require("express");
const router = express.Router();
const {
    createToolBlogCardSection,
    getAllToolBlogCardSections,
    getToolBlogCardSectionById,
    updateToolBlogCardSection,
    deleteToolBlogCardSection
} = require("../controller/toolBlogCardSectionController");

// POST - Create new card
router.post("/", createToolBlogCardSection);

// GET - Get all cards
router.get("/", getAllToolBlogCardSections);

// GET - Get card by ID
router.get("/:id", getToolBlogCardSectionById);

// PUT - Update card
router.put("/:id", updateToolBlogCardSection);

// DELETE - Delete card
router.delete("/:id", deleteToolBlogCardSection);

module.exports = router;
