const path = require("path");
const fs = require("fs");
const ComparisonToolBlog = require("../models/ComparisonToolBlog");

const uploadDir = path.join(__dirname, "../uploads/comparison-tool-blog");

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Create Comparison Tool Blog
exports.createComparisonToolBlog = async (req, res) => {
    try {
        const { title, head1, body } = req.body;

        if (!title || !head1 || !body) {
            return res.status(400).json({ success: false, message: "Title, head1, and body are required" });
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

                    return path.join("uploads", "comparison-tool-blog", filename).replace(/\\/g, "/");
                })
            );
        }

        const blog = new ComparisonToolBlog({
            title,
            head1,
            body,
            images: imagePaths
        });

        await blog.save();

        res.status(201).json({ success: true, data: blog, id: blog._id });
    } catch (error) {
        console.error("❌ Error in createComparisonToolBlog:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get all blogs
exports.getAllComparisonToolBlogs = async (req, res) => {
    try {
        const blogs = await ComparisonToolBlog.find();
        res.status(200).json({ success: true, data: blogs });
    } catch (error) {
        console.error("❌ Error in getAllComparisonToolBlogs:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get blog by ID
exports.getComparisonToolBlogById = async (req, res) => {
    try {
        const blog = await ComparisonToolBlog.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        console.error("❌ Error in getComparisonToolBlogById:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update blog
exports.updateComparisonToolBlog = async (req, res) => {
    try {
        const { title, head1, body } = req.body;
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

                    return path.join("uploads", "comparison-tool-blog", filename).replace(/\\/g, "/");
                })
            );
        }

        const updatedBlog = await ComparisonToolBlog.findByIdAndUpdate(
            req.params.id,
            {
                title,
                head1,
                body,
                ...(imagePaths.length > 0 && { images: imagePaths })
            },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }

        res.status(200).json({ success: true, data: updatedBlog });
    } catch (error) {
        console.error("❌ Error in updateComparisonToolBlog:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Delete blog
exports.deleteComparisonToolBlog = async (req, res) => {
    try {
        const deletedBlog = await ComparisonToolBlog.findByIdAndDelete(req.params.id);

        if (!deletedBlog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }

        res.status(200).json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        console.error("❌ Error in deleteComparisonToolBlog:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
