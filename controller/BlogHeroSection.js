const BlogHeroSection = require('../models/BlogHeroSection');
const path = require('path');
const fs = require('fs');

// Configure upload directory
const uploadDir = path.join(process.cwd(), 'uploads', 'blog-hero');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Get all BlogHeroSections
exports.getBlogHeroSections = async (req, res) => {
    try {
        const blogHeroSections = await BlogHeroSection.find();
        res.status(200).json({
            success: true,
            count: blogHeroSections.length,
            data: blogHeroSections
        });
    } catch (error) {
        console.error('❌ Error fetching blog hero sections:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Create BlogHeroSection
exports.createBlogHeroSection = async (req, res) => {
    try {
        if (!req.files || !req.files.images) {
            return res.status(400).json({ success: false, message: 'Please upload image files' });
        }

        let images = req.files.images;

        // Ensure images is always an array
        if (!Array.isArray(images)) {
            images = [images];
        }

        const imagePaths = [];

        for (const image of images) {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const ext = path.extname(image.name);
            const filename = uniqueSuffix + ext;
            const filepath = path.join(uploadDir, filename);

            // Move file to uploads/blog-hero
            await image.mv(filepath);

            // Store relative path (public URL style)
            const relativePath = path.join('uploads', 'blog-hero', filename).replace(/\\/g, '/');
            imagePaths.push(relativePath);
        }

        const blogHeroSection = new BlogHeroSection({
            heading: req.body.heading,
            heroBody: req.body.heroBody,
            primaryButtonCTCText: req.body.primaryButtonCTCText,
            primaryButtonCTClink: req.body.primaryButtonCTClink,
            SecondaryButtonCTCText: req.body.SecondaryButtonCTCText,
            SecondaryButtonCTClink: req.body.SecondaryButtonCTClink,
            images: imagePaths
        });

        await blogHeroSection.save();

        res.status(201).json({ success: true, data: blogHeroSection, id: blogHeroSection._id });
    } catch (error) {
        console.error('❌ Error in createBlogHeroSection:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};


// Update BlogHeroSection
exports.updateBlogHeroSection = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.files && req.files.image) {
            const image = req.files.image;
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const ext = path.extname(image.name);
            const filename = uniqueSuffix + ext;
            const filepath = path.join(uploadDir, filename);

            await image.mv(filepath);

            const relativePath = path.join('uploads', 'blog-hero', filename).replace(/\\/g, '/');
            updateData.images = [relativePath];
        }

        const updatedSection = await BlogHeroSection.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedSection) {
            return res.status(404).json({ success: false, message: 'BlogHeroSection not found' });
        }

        res.status(200).json({ success: true, data: updatedSection });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete BlogHeroSection
exports.deleteBlogHeroSection = async (req, res) => {
    try {
        const { id } = req.params;
        const section = await BlogHeroSection.findByIdAndDelete(id);

        if (!section) {
            return res.status(404).json({ success: false, message: 'BlogHeroSection not found' });
        }

        // Delete associated images from uploads/blog-hero
        if (section.images && section.images.length > 0) {
            section.images.forEach(imagePath => {
                const absPath = path.join(process.cwd(), imagePath);
                if (fs.existsSync(absPath)) {
                    fs.unlinkSync(absPath);
                }
            });
        }

        res.status(200).json({ success: true, message: 'BlogHeroSection deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
