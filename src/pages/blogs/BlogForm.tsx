import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogsAPI, categoriesAPI, tagsAPI } from '../../services/api';
import type { Category, Tag } from '../../types';
import SimpleEditor from '../../components/editor/SimpleEditor';

interface BlogFormData {
  title: string;
  excerpt: string;
  content: string;
  category_id?: number;
  status: 'draft' | 'published';
  tags: string[];
  meta_title: string;
  meta_description: string;
  additional_images?: string[];  // ✅ Add this
  additional_videos?: string[];  // ✅ Add this
}

const BlogForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category_id: '',
    status: 'draft',
    tags: [] as string[],
    meta_title: '',
    meta_description: '',
    featured_image: '',
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingVideos, setUploadingVideos] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedVideos, setUploadedVideos] = useState<string[]>([]);

  useEffect(() => {
    loadCategories();
    loadTags();
    if (isEditMode) {
      loadBlog();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadTags = async () => {
    try {
      const response = await tagsAPI.getAll();
      setAvailableTags(response.data || []);
    } catch (error) {
      console.error('Error loading tags:', error);
    }
  };

  const loadBlog = async () => {
    if (!id) return;
    try {
      const response = await blogsAPI.getOne(parseInt(id));
      const blog = response.data;
      if (blog) {
        setFormData({
          title: blog.title,
          excerpt: blog.excerpt || '',
          content: blog.content,
          category_id: blog.category_id?.toString() || '',
          status: blog.status,
          tags: blog.tags?.map(t => t.name) || [],
          meta_title: blog.meta_title || '',
          meta_description: blog.meta_description || '',
          featured_image: blog.featured_image || '',
        });

        // Load additional media
        if (blog.additional_images) {
          setUploadedImages(Array.isArray(blog.additional_images) ? blog.additional_images : []);
        }
        if (blog.additional_videos) {
          setUploadedVideos(Array.isArray(blog.additional_videos) ? blog.additional_videos : []);
        }
      }
    } catch (error) {
      console.error('Error loading blog:', error);
      setError('Failed to load blog');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data: Partial<BlogFormData> = {
        ...formData,
        status: formData.status as 'draft' | 'published',
        category_id: formData.category_id ? parseInt(formData.category_id) : undefined,
        additional_images: uploadedImages,
        additional_videos: uploadedVideos,
      };

      if (isEditMode && id) {
        await blogsAPI.update(parseInt(id), data as any);
      } else {
        await blogsAPI.create(data as any);
      }

      navigate('/blogs');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save blog');
    } finally {
      setLoading(false);
    }
  };

  const handleTagToggle = (tagName: string) => {
    if (formData.tags.includes(tagName)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tagName) });
    } else {
      setFormData({ ...formData, tags: [...formData.tags, tagName] });
    }
  };

  const handleFeaturedImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingFeatured(true);
      const response = await blogsAPI.uploadFeaturedImage(file);
      setFormData({ ...formData, featured_image: response.data.path });
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload featured image');
    } finally {
      setUploadingFeatured(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImages(true);
      const response = await blogsAPI.uploadImage(file);
      setUploadedImages([...uploadedImages, response.data.url]);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploadingImages(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingVideos(true);
      const response = await blogsAPI.uploadVideo(file);
      setUploadedVideos([...uploadedVideos, response.data.url]);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload video');
    } finally {
      setUploadingVideos(false);
    }
  };

  const removeUploadedImage = (url: string) => {
    setUploadedImages(uploadedImages.filter(img => img !== url));
  };

  const removeUploadedVideo = (url: string) => {
    setUploadedVideos(uploadedVideos.filter(vid => vid !== url));
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>
        {isEditMode ? 'Edit Blog' : 'Create New Blog'}
      </h1>

      {error && (
        <div style={{
          padding: '1rem',
          background: '#fee2e2',
          color: '#991b1b',
          borderRadius: '0.5rem',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            Basic Information
          </h2>

          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              type="text"
              className="form-input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Excerpt</label>
            <textarea
              className="form-input"
              rows={3}
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              placeholder="Brief description of the blog post"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Featured Image</label>
            <input
              type="file"
              className="form-input"
              accept="image/*"
              onChange={handleFeaturedImageUpload}
              disabled={uploadingFeatured}
            />
            {uploadingFeatured && <p style={{ color: '#7c3aed', marginTop: '0.5rem' }}>Uploading...</p>}
            {formData.featured_image && (
              <div style={{ marginTop: '1rem' }}>
                <img
                  src={`http://localhost:8000/storage/${formData.featured_image}`}
                  alt="Featured"
                  style={{ maxWidth: '200px', borderRadius: '0.5rem' }}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Content *</label>
            <SimpleEditor
              content={formData.content}
              onChange={(html) => setFormData({ ...formData, content: html })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input"
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status *</label>
              <select
                className="form-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tags</label>
            <div style={{
              border: '1px solid #d1d5db',
              borderRadius: '0.5rem',
              padding: '0.75rem',
              maxHeight: '200px',
              overflowY: 'auto'
            }}>
              {availableTags.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '1rem' }}>
                  No tags available. Create tags in the Tags management page.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {availableTags.map((tag) => (
                    <label
                      key={tag.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        borderRadius: '0.25rem',
                        transition: 'background 0.2s',
                        background: formData.tags.includes(tag.name) ? '#f3e8ff' : 'transparent'
                      }}
                      onMouseEnter={(e) => {
                        if (!formData.tags.includes(tag.name)) {
                          e.currentTarget.style.background = '#f9fafb';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!formData.tags.includes(tag.name)) {
                          e.currentTarget.style.background = 'transparent';
                        }
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.tags.includes(tag.name)}
                        onChange={() => handleTagToggle(tag.name)}
                        style={{ cursor: 'pointer' }}
                      />
                      <span className="badge badge-success">{tag.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            {formData.tags.length > 0 && (
              <div style={{ marginTop: '0.5rem' }}>
                <small style={{ color: '#6b7280' }}>
                  Selected: {formData.tags.join(', ')}
                </small>
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            Additional Media
          </h2>

          <div className="form-group">
            <label className="form-label">Upload Images</label>
            <input
              type="file"
              className="form-input"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploadingImages}
            />
            {uploadingImages && <p style={{ color: '#7c3aed', marginTop: '0.5rem' }}>Uploading image...</p>}
            {uploadedImages.length > 0 && (
              <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {uploadedImages.map((url, index) => (
                  <div key={index} style={{ position: 'relative' }}>
                    <img
                      src={`http://localhost:8000${url}`}
                      alt={`Uploaded ${index + 1}`}
                      style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '0.5rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => removeUploadedImage(url)}
                      style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      ×
                    </button>
                    <small style={{ display: 'block', marginTop: '0.25rem', color: '#6b7280', fontSize: '0.75rem', wordBreak: 'break-all' }}>
                      {url}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Upload Videos</label>
            <input
              type="file"
              className="form-input"
              accept="video/*"
              onChange={handleVideoUpload}
              disabled={uploadingVideos}
            />
            {uploadingVideos && <p style={{ color: '#7c3aed', marginTop: '0.5rem' }}>Uploading video...</p>}
            {uploadedVideos.length > 0 && (
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {uploadedVideos.map((url, index) => (
                  <div key={index} style={{ position: 'relative', border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem' }}>
                    <video
                      src={`http://localhost:8000${url}`}
                      controls
                      style={{ width: '100%', maxWidth: '500px', borderRadius: '0.5rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => removeUploadedVideo(url)}
                      className="btn btn-danger"
                      style={{ marginTop: '0.5rem' }}
                    >
                      Remove Video
                    </button>
                    <small style={{ display: 'block', marginTop: '0.5rem', color: '#6b7280', wordBreak: 'break-all' }}>
                      {url}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            SEO Settings
          </h2>

          <div className="form-group">
            <label className="form-label">Meta Title</label>
            <input
              type="text"
              className="form-input"
              value={formData.meta_title}
              onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
              placeholder="SEO title for search engines"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Meta Description</label>
            <textarea
              className="form-input"
              rows={3}
              value={formData.meta_description}
              onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
              placeholder="SEO description for search engines"
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : (isEditMode ? 'Update Blog' : 'Create Blog')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/blogs')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;
