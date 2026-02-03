const express = require('express');
const {
  getPosts,
  createPost,
  likePost,
  commentPost
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Post Routes
 */

// GET /api/posts - Get all posts (public)
router.get('/', getPosts);

// POST /api/posts - Create new post (protected)
router.post('/', protect, createPost);

// PUT /api/posts/:id/like - Like/unlike post (protected)
router.put('/:id/like', protect, likePost);

// POST /api/posts/:id/comment - Add comment (protected)
router.post('/:id/comment', protect, commentPost);

module.exports = router;
