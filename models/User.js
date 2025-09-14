const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // Mapping each section to the user
    blogHeroSections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "BlogHeroSection",
      },
    ],
    toolsMentionedSections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ToolsMentionedSection",
      },
    ],
    stickyBannerCardSections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "StickyBannerCardOfferSection",
      },
    ],
    comparisonToolBlogs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ComparisonToolBlog",
      },
    ],
    toolBlogCards: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ToolBlogCardSection",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
