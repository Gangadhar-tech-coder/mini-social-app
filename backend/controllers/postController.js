const Post = require('../models/Post');

/**
 * @route   GET /api/posts
 * @desc    Get all posts with pagination
 * @access  Public
 */
const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const total = await Post.countDocuments();

    // Fetch posts sorted by newest first
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get Posts Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching posts'
    });
  }
};

/**
 * @route   POST /api/posts
 * @desc    Create a new post
 * @access  Private (requires authentication)
 */
const createPost = async (req, res) => {
  try {
    const { text, image } = req.body;

    // Validate: at least text or image must be provided
    if (!text && !image) {
      return res.status(400).json({
        success: false,
        message: 'Post must contain either text or image'
      });
    }

    // Create post
    const post = await Post.create({
      userId: req.user._id,
      username: req.user.username,
      text: text || '',
      image: image || '',
      likes: [],
      comments: []
    });

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: post
    });
  } catch (error) {
    console.error('Create Post Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating post'
    });
  }
};

/**
 * @route   PUT /api/posts/:id/like
 * @desc    Toggle like on a post
 * @access  Private (requires authentication)
 */
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const username = req.user.username;

    // Check if user already liked the post
    const alreadyLiked = post.likes.includes(username);

    if (alreadyLiked) {
      // Unlike: remove username from likes array
      post.likes = post.likes.filter(u => u !== username);
    } else {
      // Like: add username to likes array
      post.likes.push(username);
    }

    await post.save();

    res.json({
      success: true,
      message: alreadyLiked ? 'Post unliked' : 'Post liked',
      data: post
    });
  } catch (error) {
    console.error('Like Post Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error liking post'
    });
  }
};

/**
 * @route   POST /api/posts/:id/comment
 * @desc    Add a comment to a post
 * @access  Private (requires authentication)
 */
const commentPost = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required'
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Add comment to post
    post.comments.push({
      username: req.user.username,
      text: text.trim()
    });

    await post.save();

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: post
    });
  } catch (error) {
    console.error('Comment Post Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error adding comment'
    });
  }
};

module.exports = {
  getPosts,
  createPost,
  likePost,
  commentPost
};
