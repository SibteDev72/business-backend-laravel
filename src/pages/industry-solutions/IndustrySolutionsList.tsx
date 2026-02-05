import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { industrySolutionService } from '../../services/industrySolutions';
import type { IndustrySolution } from '../../services/industrySolutions';

const IndustrySolutionsList: React.FC = () => {
  const [solutions, setSolutions] = useState<IndustrySolution[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadSolutions();
  }, []);

  const loadSolutions = async () => {
    try {
      const data = await industrySolutionService.getAll();
      setSolutions(data);
    } catch (error) {
      console.error('Error loading industry solutions:', error);
      alert('Failed to load industry solutions');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this industry solution?')) {
      return;
    }

    try {
      await industrySolutionService.delete(id);
      alert('Industry solution deleted successfully');
      loadSolutions();
    } catch (error) {
      console.error('Error deleting industry solution:', error);
      alert('Failed to delete industry solution');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <p>Loading industry solutions...</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Industry Solutions</h1>
        <Link
          to="/industry-solutions/new"
          className="btn btn-primary"
          style={{ padding: '0.75rem 1.5rem' }}
        >
          Add New Solution
        </Link>
      </div>

      {solutions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '0.5rem' }}>
          <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>No industry solutions found</p>
          <Link to="/industry-solutions/new" style={{ color: '#7c3aed', textDecoration: 'underline' }}>
            Create your first industry solution
          </Link>
        </div>
      ) : (
        <div style={{ background: 'white', borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <tr>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Title</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Description</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Projects</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Tags</th>
                <th style={{ padding: '1rem', textAlign: 'right', fontWeight: '600' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {solutions.map((solution) => (
                <tr key={solution.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ fontWeight: '500' }}>{solution.title}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ color: '#6b7280' }}>
                      {solution.description.length > 100
                        ? solution.description.substring(0, 100) + '...'
                        : solution.description}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      background: '#e0e7ff',
                      color: '#4338ca',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}>
                      {solution.projects?.length || 0} projects
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {solution.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          style={{
                            padding: '0.25rem 0.5rem',
                            background: '#f3f4f6',
                            fontSize: '0.75rem',
                            borderRadius: '0.25rem'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                      {solution.tags.length > 3 && (
                        <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                          +{solution.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => navigate(`/industry-solutions/edit/${solution.id}`)}
                      className="btn btn-secondary"
                      style={{ marginRight: '0.5rem', padding: '0.5rem 1rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(solution.id!)}
                      className="btn btn-danger"
                      style={{ padding: '0.5rem 1rem' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default IndustrySolutionsList;
