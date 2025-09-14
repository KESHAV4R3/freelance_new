const express = require('express');
const router = express.Router();
const ToolsMentionedSectionController = require('../controller/ToolsMentionedSection');

// Create
router.post('/', ToolsMentionedSectionController.createToolsMentionedSection);

// Get all
router.get('/', ToolsMentionedSectionController.getToolsMentionedSections);

// Update
router.put('/:id', ToolsMentionedSectionController.updateToolsMentionedSection);

// Delete
router.delete('/:id', ToolsMentionedSectionController.deleteToolsMentionedSection);

module.exports = router;
