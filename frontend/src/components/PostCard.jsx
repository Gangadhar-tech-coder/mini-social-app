import React, { useState } from 'react';
import { postAPI } from '../services/api';

/**
 * PostCard Component
 * Displays individual post with like and comment functionality
 */
const PostCard = ({ post, onUpdate }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isLiked = post.likes?.includes(currentUser.username);

  /**
   * Format timestamp to readable format
   */
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  /**
   * Get initials for avatar
   */
  const getInitials = (username) => {
    return username ? username.charAt(0).toUpperCase() : '?';
  };

  /**
   * Handle like/unlike
   */
  const handleLike = async () => {
    try {
      const response = await postAPI.likePost(post._id);
      if (response.data.success && onUpdate) {
        onUpdate(response.data.data);
      }
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  /**
   * Handle comment submission
   */
  const handleComment = async (e) => {
    e.preventDefault();
    
    if (!commentText.trim()) return;

    setLoading(true);
    try {
      const response = await postAPI.commentPost(post._id, { text: commentText });
      if (response.data.success && onUpdate) {
        onUpdate(response.data.data);
        setCommentText('');
      }
    } catch (err) {
      console.error('Error commenting:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <div className="post-avatar">
          {getInitials(post.username)}
        </div>
        <div className="post-user-info">
          <h4>@{post.username}</h4>
          <span className="post-time">{formatTime(post.createdAt)}</span>
        </div>
      </div>

      {/* Post Content */}
      <div className="post-content">
        {post.text && <p className="post-text">{post.text}</p>}
        {post.image && (
          <img src={post.image} alt="Post content" className="post-image" />
        )}
      </div>

      {/* Post Actions */}
      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`action-btn ${isLiked ? 'liked' : ''}`}
        >
          <svg
            fill={isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          {post.likes?.length || 0} Likes
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="action-btn"
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          {post.comments?.length || 0} Comments
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="comments-section">
          {post.comments && post.comments.length > 0 && (
            <div className="comments-list">
              {post.comments.map((comment, index) => (
                <div key={index} className="comment-item">
                  <div className="comment-username">@{comment.username}</div>
                  <div className="comment-text">{comment.text}</div>
                </div>
              ))}
            </div>
          )}

          {/* Comment Form */}
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button
              type="submit"
              disabled={loading || !commentText.trim()}
              className="comment-submit-btn"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PostCard;
