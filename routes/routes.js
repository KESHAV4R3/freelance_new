const express = require('express');
const router = express.Router();
const BlogHeroSectionController = require('../controller/BlogHeroSection');

// Create BlogHeroSection
router.post('/', BlogHeroSectionController.createBlogHeroSection);

// Get all BlogHeroSections
router.get('/', BlogHeroSectionController.getBlogHeroSections);

// Update BlogHeroSection
router.put('/:id', BlogHeroSectionController.updateBlogHeroSection);

// Delete BlogHeroSection
router.delete('/:id', BlogHeroSectionController.deleteBlogHeroSection);

module.exports = router;
