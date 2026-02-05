import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>
        Dashboard
      </h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            Blogs
          </h3>
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
            Manage your blog posts
          </p>
          <Link to="/blogs" className="btn btn-primary">
            View Blogs
          </Link>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            Categories
          </h3>
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
            Organize your content
          </p>
          <Link to="/categories" className="btn btn-primary">
            View Categories
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
