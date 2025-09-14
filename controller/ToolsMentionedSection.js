const ToolsMentionedSection = require('../models/ToolsMentionedSection');
const path = require('path');
const fs = require('fs');

// Configure upload directory for tools section
const uploadDir = path.join(__dirname, '../uploads/tools-mentioned');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Create new ToolsMentionedSection
exports.createToolsMentionedSection = async (req, res) => {
    try {
        if (!req.files || !req.files.images) {
            return res.status(400).json({ success: false, message: 'Please upload image files' });
        }

        let images = req.files.images;

        // Handle single vs multiple files
        if (!Array.isArray(images)) {
            images = [images];
        }

        const imagePaths = [];

        for (const image of images) {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const ext = path.extname(image.name);
            const filename = uniqueSuffix + ext;
            const filepath = path.join(uploadDir, filename);

            await image.mv(filepath);

            const relativePath = path.join('uploads', 'tools-mentioned', filename).replace(/\\/g, '/');
            imagePaths.push(relativePath);
        }

        const section = new ToolsMentionedSection({
            sectionHeading: req.body.sectionHeading,
            tipBulbText: req.body.tipBulbText,
            images: imagePaths
        });

        await section.save();

        res.status(201).json({ success: true, data: section, id: section._id });
    } catch (error) {
        console.error('❌ Error creating ToolsMentionedSection:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// ✅ Get all ToolsMentionedSections
exports.getToolsMentionedSections = async (req, res) => {
    try {
        const sections = await ToolsMentionedSection.find();
        res.status(200).json({ success: true, data: sections });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Update ToolsMentionedSection
exports.updateToolsMentionedSection = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.files && req.files.images) {
            let images = req.files.images;

            if (!Array.isArray(images)) {
                images = [images];
            }

            const imagePaths = [];

            for (const image of images) {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                const ext = path.extname(image.name);
                const filename = uniqueSuffix + ext;
                const filepath = path.join(uploadDir, filename);

                await image.mv(filepath);

                const relativePath = path.join('uploads', 'tools-mentioned', filename).replace(/\\/g, '/');
                imagePaths.push(relativePath);
            }

            updateData.images = imagePaths;
        }

        const updatedSection = await ToolsMentionedSection.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedSection) {
            return res.status(404).json({ success: false, message: 'Section not found' });
        }

        res.status(200).json({ success: true, data: updatedSection });
    } catch (error) {
        console.error('❌ Error updating ToolsMentionedSection:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Delete ToolsMentionedSection
exports.deleteToolsMentionedSection = async (req, res) => {
    try {
        const { id } = req.params;
        const section = await ToolsMentionedSection.findByIdAndDelete(id);

        if (!section) {
            return res.status(404).json({ success: false, message: 'Section not found' });
        }

        // Remove images from disk
        if (section.images && section.images.length > 0) {
            section.images.forEach(imagePath => {
                const absPath = path.join(process.cwd(), imagePath);
                if (fs.existsSync(absPath)) {
                    fs.unlinkSync(absPath);
                }
            });
        }

        res.status(200).json({ success: true, message: 'Section deleted successfully' });
    } catch (error) {
        console.error('❌ Error deleting ToolsMentionedSection:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};
