import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { industrySolutionService } from '../../services/industrySolutions';
import type { IndustrySolution, IndustryProject } from '../../services/industrySolutions';
import { MdAdd, MdDelete, MdArrowBack } from 'react-icons/md';

const IndustrySolutionForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState<IndustrySolution>({
    title: '',
    description: '',
    tags: [],
    projects: [],
  });

  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      loadSolution();
    }
  }, [id]);

  const loadSolution = async () => {
    try {
      setLoading(true);
      const data = await industrySolutionService.getById(Number(id));
      setFormData(data);
    } catch (error) {
      console.error('Error loading industry solution:', error);
      setError('Failed to load industry solution');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      if (isEditMode) {
        await industrySolutionService.update(Number(id), formData);
      } else {
        await industrySolutionService.create(formData);
      }
      navigate('/industry-solutions');
    } catch (error) {
      console.error('Error saving industry solution:', error);
      setError('Failed to save industry solution');
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(tag => tag !== tagToRemove) });
  };

  const addProject = () => {
    const newProject: IndustryProject = {
      name: '',
      featured_image: '',
      additional_images: [],
      additional_videos: [],
      features: [''],
      outcomes: [''],
      tech: [''],
      accuracy: '',
    };
    setFormData({ ...formData, projects: [...formData.projects, newProject] });
  };

  const updateProject = (index: number, field: keyof IndustryProject, value: any) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index] = { ...updatedProjects[index], [field]: value };
    setFormData({ ...formData, projects: updatedProjects });
  };

  const removeProject = (index: number) => {
    setFormData({ ...formData, projects: formData.projects.filter((_, i) => i !== index) });
  };

  const addArrayItem = (projectIndex: number, field: 'features' | 'outcomes' | 'tech') => {
    const updatedProjects = [...formData.projects];
    const currentArray = updatedProjects[projectIndex][field] || [];
    updatedProjects[projectIndex][field] = [...currentArray, ''];
    setFormData({ ...formData, projects: updatedProjects });
  };

  const updateArrayItem = (projectIndex: number, field: 'features' | 'outcomes' | 'tech', itemIndex: number, value: string) => {
    const updatedProjects = [...formData.projects];
    const currentArray = [...(updatedProjects[projectIndex][field] || [])];
    currentArray[itemIndex] = value;
    updatedProjects[projectIndex][field] = currentArray;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const removeArrayItem = (projectIndex: number, field: 'features' | 'outcomes' | 'tech', itemIndex: number) => {
    const updatedProjects = [...formData.projects];
    const currentArray = updatedProjects[projectIndex][field] || [];
    updatedProjects[projectIndex][field] = currentArray.filter((_, i) => i !== itemIndex);
    setFormData({ ...formData, projects: updatedProjects });
  };

  const handleProjectFeaturedImageUpload = async (projectIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const response = await industrySolutionService.uploadFeaturedImage(file);
      updateProject(projectIndex, 'featured_image', response.path);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload featured image');
    }
  };

  const handleProjectImageUpload = async (projectIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const response = await industrySolutionService.uploadImage(file);
      const updatedProjects = [...formData.projects];
      const currentImages = updatedProjects[projectIndex].additional_images || [];
      updatedProjects[projectIndex].additional_images = [...currentImages, response.url];
      setFormData({ ...formData, projects: updatedProjects });
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload image');
    }
  };

  const handleProjectVideoUpload = async (projectIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const response = await industrySolutionService.uploadVideo(file);
      const updatedProjects = [...formData.projects];
      const currentVideos = updatedProjects[projectIndex].additional_videos || [];
      updatedProjects[projectIndex].additional_videos = [...currentVideos, response.url];
      setFormData({ ...formData, projects: updatedProjects });
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload video');
    }
  };

  const removeProjectImage = (projectIndex: number, url: string) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[projectIndex].additional_images =
      (updatedProjects[projectIndex].additional_images || []).filter(img => img !== url);
    setFormData({ ...formData, projects: updatedProjects });
  };

  const removeProjectVideo = (projectIndex: number, url: string) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[projectIndex].additional_videos =
      (updatedProjects[projectIndex].additional_videos || []).filter(vid => vid !== url);
    setFormData({ ...formData, projects: updatedProjects });
  };

  if (loading && isEditMode) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate('/industry-solutions')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1.5rem',
          background: 'transparent',
          border: 'none',
          color: '#7c3aed',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '500'
        }}
      >
        <MdArrowBack /> Back to Industry Solutions
      </button>

      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        {isEditMode ? 'Edit Industry Solution' : 'Create New Industry Solution'}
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
        {/* Basic Information Card */}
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
            <label className="form-label">Description *</label>
            <textarea
              className="form-input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label className="form-label">Tags</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <input
                type="text"
                className="form-input"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="Add a tag"
              />
              <button
                type="button"
                onClick={addTag}
                className="btn btn-secondary"
                style={{ flexShrink: 0 }}
              >
                Add
              </button>
            </div>
            {formData.tags.length > 0 && (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {formData.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '0.5rem 0.75rem',
                      background: '#e0e7ff',
                      color: '#4338ca',
                      borderRadius: '0.375rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.875rem'
                    }}
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#ef4444',
                        display: 'flex',
                        padding: 0
                      }}
                    >
                      <MdDelete size={16} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Projects Card */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Projects</h2>
            <button
              type="button"
              onClick={addProject}
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
            >
              <MdAdd /> Add Project
            </button>
          </div>

          {formData.projects.map((project, projectIndex) => (
            <div
              key={projectIndex}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                marginBottom: '1.5rem',
                background: '#f9fafb'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#374151' }}>
                  Project {projectIndex + 1}
                </h3>
                <button
                  type="button"
                  onClick={() => removeProject(projectIndex)}
                  className="btn btn-danger"
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
                >
                  <MdDelete /> Remove
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Project Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={project.name}
                  onChange={(e) => updateProject(projectIndex, 'name', e.target.value)}
                  required
                />
              </div>

              {/* Featured Image */}
              <div className="form-group">
                <label className="form-label">Featured Image</label>
                <input
                  type="file"
                  className="form-input"
                  accept="image/*"
                  onChange={(e) => handleProjectFeaturedImageUpload(projectIndex, e)}
                />
                {project.featured_image && (
                  <div style={{ marginTop: '1rem' }}>
                    <img
                      src={`http://localhost:8000/storage/${project.featured_image}`}
                      alt="Featured"
                      style={{ maxWidth: '200px', borderRadius: '0.5rem' }}
                    />
                  </div>
                )}
              </div>

              {/* Additional Images */}
              <div className="form-group">
                <label className="form-label">Additional Images</label>
                <input
                  type="file"
                  className="form-input"
                  accept="image/*"
                  onChange={(e) => handleProjectImageUpload(projectIndex, e)}
                />
                {(project.additional_images || []).length > 0 && (
                  <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    {(project.additional_images || []).map((url, index) => (
                      <div key={index} style={{ position: 'relative' }}>
                        <img
                          src={`http://localhost:8000${url}`}
                          alt={`Additional ${index + 1}`}
                          style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '0.5rem' }}
                        />
                        <button
                          type="button"
                          onClick={() => removeProjectImage(projectIndex, url)}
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
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Videos */}
              <div className="form-group">
                <label className="form-label">Additional Videos</label>
                <input
                  type="file"
                  className="form-input"
                  accept="video/*"
                  onChange={(e) => handleProjectVideoUpload(projectIndex, e)}
                />
                {(project.additional_videos || []).length > 0 && (
                  <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {(project.additional_videos || []).map((url, index) => (
                      <div key={index} style={{ position: 'relative', border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem' }}>
                        <video
                          src={`http://localhost:8000${url}`}
                          controls
                          style={{ width: '100%', maxWidth: '500px', borderRadius: '0.5rem' }}
                        />
                        <button
                          type="button"
                          onClick={() => removeProjectVideo(projectIndex, url)}
                          className="btn btn-danger"
                          style={{ marginTop: '0.5rem' }}
                        >
                          Remove Video
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="form-group">
                <label className="form-label">Features</label>
                {project.features.map((feature, featureIndex) => (
                  <div key={featureIndex} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      value={feature}
                      onChange={(e) => updateArrayItem(projectIndex, 'features', featureIndex, e.target.value)}
                      placeholder="Feature description"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem(projectIndex, 'features', featureIndex)}
                      className="btn btn-danger"
                      style={{ padding: '0.75rem', flexShrink: 0 }}
                    >
                      <MdDelete />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem(projectIndex, 'features')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  + Add Feature
                </button>
              </div>

              {/* Outcomes */}
              <div className="form-group">
                <label className="form-label">Outcomes</label>
                {project.outcomes.map((outcome, outcomeIndex) => (
                  <div key={outcomeIndex} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      value={outcome}
                      onChange={(e) => updateArrayItem(projectIndex, 'outcomes', outcomeIndex, e.target.value)}
                      placeholder="Outcome description"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem(projectIndex, 'outcomes', outcomeIndex)}
                      className="btn btn-danger"
                      style={{ padding: '0.75rem', flexShrink: 0 }}
                    >
                      <MdDelete />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem(projectIndex, 'outcomes')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  + Add Outcome
                </button>
              </div>

              {/* Tech Stack */}
              <div className="form-group">
                <label className="form-label">Tech Stack</label>
                {(project.tech || []).map((tech, techIndex) => (
                  <div key={techIndex} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      value={tech}
                      onChange={(e) => updateArrayItem(projectIndex, 'tech', techIndex, e.target.value)}
                      placeholder="Technology name"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem(projectIndex, 'tech', techIndex)}
                      className="btn btn-danger"
                      style={{ padding: '0.75rem', flexShrink: 0 }}
                    >
                      <MdDelete />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem(projectIndex, 'tech')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  + Add Tech
                </button>
              </div>

              {/* Accuracy */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Accuracy (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  value={project.accuracy || ''}
                  onChange={(e) => updateProject(projectIndex, 'accuracy', e.target.value)}
                  placeholder="e.g., 94% vs. 78% industry average"
                />
              </div>
            </div>
          ))}

          {formData.projects.length === 0 && (
            <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
              No projects added yet. Click "Add Project" to get started.
            </p>
          )}
        </div>

        {/* Submit Buttons */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={() => navigate('/industry-solutions')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Saving...' : isEditMode ? 'Update Solution' : 'Create Solution'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default IndustrySolutionForm;
