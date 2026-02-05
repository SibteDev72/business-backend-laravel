import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { projectsAPI } from '../../services/api';
import type { Project } from '../../types';
import { MdAdd, MdEdit, MdDelete, MdStar, MdWork } from 'react-icons/md';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ProjectsList: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/images/placeholder.jpg';
    // If it's already a full URL, return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    // If it starts with /storage/, prepend API base
    if (imagePath.startsWith('/storage/')) {
      return `${API_BASE_URL}${imagePath}`;
    }
    // If it's just a path, prepend full URL
    return `${API_BASE_URL}/storage/${imagePath}`;
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectsAPI.getAll();
      setProjects(response.data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
      alert('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await projectsAPI.delete(id);
      alert('Project deleted successfully');
      loadProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project');
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div className="spinner" style={{ width: '40px', height: '40px' }}></div>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Loading projects...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header Section */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '700',
            margin: '0 0 0.5rem 0',
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <MdWork style={{ color: '#652C8F' }} />
            Projects
          </h1>
          <p style={{ color: '#6b7280', margin: 0, fontSize: '0.9375rem' }}>
            Manage your portfolio projects
          </p>
        </div>
        <Link
          to="/projects/new"
          className="btn btn-primary"
          style={{
            padding: '0.875rem 1.5rem',
            fontSize: '0.9375rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <MdAdd size={20} />
          Add New Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="modern-card" style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          background: 'white'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            boxShadow: '0 4px 12px rgba(101, 44, 143, 0.2)'
          }}>
            <MdWork size={40} style={{ color: '#652C8F' }} />
          </div>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            color: '#1f2937',
            margin: '0 0 0.5rem 0'
          }}>
            No projects found
          </h3>
          <p style={{
            fontSize: '0.9375rem',
            color: '#6b7280',
            margin: '0 0 1.5rem 0'
          }}>
            Get started by creating your first project
          </p>
          <Link to="/projects/new" className="btn btn-primary">
            <MdAdd size={20} />
            Create your first project
          </Link>
        </div>
      ) : (
        <div className="modern-card" style={{
          background: 'white',
          overflow: 'hidden'
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="modern-table">
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>Order</th>
                  <th style={{ width: '100px' }}>Image</th>
                  <th style={{ minWidth: '200px' }}>Name</th>
                  <th style={{ minWidth: '300px' }}>Description</th>
                  <th style={{ width: '100px' }}>Stars</th>
                  <th style={{ minWidth: '200px' }}>Tags</th>
                  <th style={{ width: '180px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <span className="modern-badge badge-purple" style={{
                        fontSize: '0.8125rem'
                      }}>
                        {project.order || 0}
                      </span>
                    </td>
                    <td>
                      <div style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #e5e7eb'
                      }}>
                        <img
                          src={getImageUrl(project.image)}
                          alt={project.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{
                          fontWeight: '600',
                          color: '#1f2937',
                          fontSize: '0.9375rem'
                        }}>
                          {project.name}
                        </span>
                        {project.niche && (
                          <span className="modern-badge badge-gray" style={{
                            width: 'fit-content',
                            fontSize: '0.75rem'
                          }}>
                            {project.niche}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.875rem',
                        lineHeight: '1.5',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {project.description.length > 120
                          ? project.description.substring(0, 120) + '...'
                          : project.description}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                        <MdStar style={{ color: '#f59e0b', fontSize: '1.125rem' }} />
                        <span style={{
                          color: '#1f2937',
                          fontWeight: '600',
                          fontSize: '0.9375rem'
                        }}>
                          {project.stars}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', maxWidth: '250px' }}>
                        {project.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="modern-badge badge-gray"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="modern-badge badge-purple" style={{ fontSize: '0.75rem' }}>
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => navigate(`/projects/edit/${project.id}`)}
                          className="btn btn-secondary"
                          style={{
                            padding: '0.5rem 1rem',
                            fontSize: '0.875rem'
                          }}
                        >
                          <MdEdit size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="btn btn-danger"
                          style={{
                            padding: '0.5rem 1rem',
                            fontSize: '0.875rem'
                          }}
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div style={{
            padding: '1rem 1.5rem',
            background: '#fafafa',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <p style={{
              margin: 0,
              color: '#6b7280',
              fontSize: '0.875rem'
            }}>
              Total projects: <strong style={{ color: '#1f2937' }}>{projects.length}</strong>
            </p>
            <p style={{
              margin: 0,
              color: '#6b7280',
              fontSize: '0.75rem'
            }}>
              Sorted by order
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsList;
