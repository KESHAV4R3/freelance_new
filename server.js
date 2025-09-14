const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fileUpload = require("express-fileupload");
const path = require("path");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(fileUpload()); // enable file upload
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // serve uploaded files statically

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
const routes = require("./routes/routes");
const toolsMentionedRoutes = require('./routes/ToolsMentionedSection');
const stickyBannerCardOfferRoutes = require("./routes/stickyBannerCardOfferRoutes");
const toolBlogCardSectionRoutes = require("./routes/toolBlogCardSectionRoutes");
const comparisonToolBlogRoutes = require("./routes/comparisonToolBlogRoutes");

app.use("/api/sticky-banner-card-offers", stickyBannerCardOfferRoutes);
app.use("/api/blog-hero", routes);
app.use('/api/tools-mentioned', toolsMentionedRoutes);
app.use("/api/tool-blog-card-sections", toolBlogCardSectionRoutes);
app.use("/api/comparison-tool-blogs", comparisonToolBlogRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
