import UserPost from "../models/UserPost.js";
import cloudinary from "../lib/config.js";

// Get all explore posts
export const getAllPosts = async (req, res) => {
  try {
    const posts = await UserPost.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    console.error("Error fetching explore posts:", error);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

// Get single post by ID
export const getPostById = async (req, res) => {
  try {
    const post = await UserPost.findById(req.params.id).populate("user", "name email");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post);
  } catch (error) {
    console.error("Error fetching post by ID:", error);
    res.status(500).json({ message: "Error fetching post" });
  }
};

// Update post
export const updatePost = async (req, res) => {
  try {
    const { title, description, image } = req.body;
    const post = await UserPost.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (image) {
      // Clean up previous images from Cloudinary if present
      if (Array.isArray(post.images) && post.images.length > 0) {
        for (const imgUrl of post.images) {
          if (typeof imgUrl === "string") {
            const publicId = imgUrl.split("/").pop().split(".")[0];
            try {
              await cloudinary.uploader.destroy(`posts/${publicId}`);
            } catch (destroyErr) {
              console.error("Cloudinary destroy error:", destroyErr);
            }
          }
        }
      }

      // Upload replacement image
      const uploadRes = await cloudinary.uploader.upload(image, {
        folder: "posts",
      });
      post.images = [uploadRes.secure_url];
    }

    // Update title and description
    if (title) post.title = title;
    if (description) post.description = description;

    const updatedPost = await post.save();
    res.status(200).json({ message: "Post updated successfully", updatedPost });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ message: "Error updating post" });
  }
};

// Delete post
export const deletePost = async (req, res) => {
  try {
    const post = await UserPost.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Clean up images from Cloudinary
    if (Array.isArray(post.images) && post.images.length > 0) {
      for (const imgUrl of post.images) {
        if (typeof imgUrl === "string") {
          const publicId = imgUrl.split("/").pop().split(".")[0];
          try {
            await cloudinary.uploader.destroy(`posts/${publicId}`);
          } catch (destroyErr) {
            console.error("Cloudinary cleanup error:", destroyErr);
          }
        }
      }
    }

    await post.deleteOne();
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Error deleting post" });
  }
};
