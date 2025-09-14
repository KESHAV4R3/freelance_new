const path = require("path");
const fs = require("fs");
const ToolBlogCardSection = require("../models/ToolBlogCardSection");

const uploadDir = path.join(__dirname, "../uploads/tool-blog-card");

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Create Tool Blog Card
exports.createToolBlogCardSection = async (req, res) => {
    try {
        const { title, body } = req.body;

        if (!title || !body) {
            return res.status(400).json({ success: false, message: "Title and body are required" });
        }

        let imagePaths = [];

        if (req.files && req.files.images) {
            const images = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

            imagePaths = await Promise.all(
                images.map(async (image) => {
                    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                    const ext = path.extname(image.name);
                    const filename = uniqueSuffix + ext;
                    const filepath = path.join(uploadDir, filename);

                    await image.mv(filepath);

                    return path.join("uploads", "tool-blog-card", filename).replace(/\\/g, "/");
                })
            );
        }

        const card = new ToolBlogCardSection({
            title,
            body,
            images: imagePaths
        });

        await card.save();

        res.status(201).json({ success: true, data: card, id: card._id });
    } catch (error) {
        console.error("❌ Error in createToolBlogCardSection:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get all
exports.getAllToolBlogCardSections = async (req, res) => {
    try {
        const cards = await ToolBlogCardSection.find();
        res.status(200).json({ success: true, data: cards });
    } catch (error) {
        console.error("❌ Error in getAllToolBlogCardSections:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get by ID
exports.getToolBlogCardSectionById = async (req, res) => {
    try {
        const card = await ToolBlogCardSection.findById(req.params.id);
        if (!card) {
            return res.status(404).json({ success: false, message: "Card not found" });
        }
        res.status(200).json({ success: true, data: card });
    } catch (error) {
        console.error("❌ Error in getToolBlogCardSectionById:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update
exports.updateToolBlogCardSection = async (req, res) => {
    try {
        const { title, body } = req.body;
        let imagePaths = [];

        if (req.files && req.files.images) {
            const images = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

            imagePaths = await Promise.all(
                images.map(async (image) => {
                    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                    const ext = path.extname(image.name);
                    const filename = uniqueSuffix + ext;
                    const filepath = path.join(uploadDir, filename);

                    await image.mv(filepath);

                    return path.join("uploads", "tool-blog-card", filename).replace(/\\/g, "/");
                })
            );
        }

        const updatedCard = await ToolBlogCardSection.findByIdAndUpdate(
            req.params.id,
            {
                title,
                body,
                ...(imagePaths.length > 0 && { images: imagePaths })
            },
            { new: true, runValidators: true }
        );

        if (!updatedCard) {
            return res.status(404).json({ success: false, message: "Card not found" });
        }

        res.status(200).json({ success: true, data: updatedCard });
    } catch (error) {
        console.error("❌ Error in updateToolBlogCardSection:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Delete
exports.deleteToolBlogCardSection = async (req, res) => {
    try {
        const deletedCard = await ToolBlogCardSection.findByIdAndDelete(req.params.id);

        if (!deletedCard) {
            return res.status(404).json({ success: false, message: "Card not found" });
        }

        res.status(200).json({ success: true, message: "Card deleted successfully" });
    } catch (error) {
        console.error("❌ Error in deleteToolBlogCardSection:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
