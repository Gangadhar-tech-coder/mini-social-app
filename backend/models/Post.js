const mongoose = require('mongoose');

/**
 * Comment Sub-Schema
 * Embedded in Post documents
 */
const commentSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

/**
 * Post Schema
 * Stores social posts with text/image content
 */
const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: {
    type: String,
    required: true
  },
  text: {
    type: String,
    trim: true,
    maxlength: [2000, 'Post text cannot exceed 2000 characters']
  },
  image: {
    type: String, // URL to image (Cloudinary or base64)
    trim: true
  },
  likes: [{
    type: String // Array of usernames who liked the post
  }],
  comments: [commentSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

/**
 * Validation: At least text or image must be provided
 */
postSchema.pre('validate', function(next) {
  if (!this.text && !this.image) {
    const error = new Error('Post must contain either text or image');
    return next(error);
  }
  next();
});

/**
 * Index for faster queries
 */
postSchema.index({ createdAt: -1 }); // Sort by newest first
postSchema.index({ userId: 1 });

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
