const express = require("express");
const router = express.Router();
const {
    createComparisonToolBlog,
    getAllComparisonToolBlogs,
    getComparisonToolBlogById,
    updateComparisonToolBlog,
    deleteComparisonToolBlog
} = require("../controller/comparisonToolBlogController");

// Create new blog
router.post("/", createComparisonToolBlog);

// Get all blogs
router.get("/", getAllComparisonToolBlogs);

// Get blog by ID
router.get("/:id", getComparisonToolBlogById);

// Update blog
router.put("/:id", updateComparisonToolBlog);

// Delete blog
router.delete("/:id", deleteComparisonToolBlog);

module.exports = router;
