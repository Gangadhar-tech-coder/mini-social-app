import React, { useState } from 'react';
import { postAPI } from '../services/api';

/**
 * CreatePost Component
 * Form to create new posts with text and/or image
 */
const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * Handle image file selection and convert to base64
   */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImage(base64String);
        setImagePreview(base64String);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Remove selected image
   */
  const removeImage = () => {
    setImage('');
    setImagePreview('');
  };

  /**
   * Handle post submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate: at least text or image required
    if (!text.trim() && !image) {
      setError('Please add text or image to your post');
      return;
    }

    setLoading(true);

    try {
      const postData = {
        text: text.trim(),
        image: image,
      };

      const response = await postAPI.createPost(postData);

      if (response.data.success) {
        // Reset form
        setText('');
        setImage('');
        setImagePreview('');
        
        // Notify parent to refresh posts
        if (onPostCreated) {
          onPostCreated(response.data.data);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-card">
      <h3>Create a Post</h3>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <textarea
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={2000}
          />
        </div>

        <div className="form-group">
          <label>Add Image (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" />
            <button
              type="button"
              onClick={removeImage}
              className="remove-image-btn"
            >
              Remove Image
            </button>
          </div>
        )}

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
