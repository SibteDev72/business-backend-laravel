import React, { useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { MdDashboard, MdArticle, MdCategory, MdLocalOffer, MdExpandMore, MdExpandLess, MdLogout, MdWork, MdMenu, MdClose } from 'react-icons/md';

const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [blogDropdownOpen, setBlogDropdownOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname.startsWith(path);

  const isBlogSectionActive = () => {
    return location.pathname.startsWith('/blogs') ||
           location.pathname.startsWith('/categories') ||
           location.pathname.startsWith('/tags');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f9fafb' }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? '280px' : '0',
        background: 'linear-gradient(180deg, #1f2937 0%, #111827 100%)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.12)',
        position: 'relative',
        zIndex: 50
      }}>
        {/* Logo Section */}
        <div style={{
          padding: '2rem 1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'rgba(101, 44, 143, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
             
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
             
            }}>
              <img
                src="/zetaver.png"
                alt="Zetaver Logo"
                style={{
                  width: '48px',
                  height: 'auto'
                }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              
              <p style={{
                fontSize: '0.75rem',
                color: '#9ca3af',
                margin: '0.25rem 0 0 0',
                fontWeight: '500',
                letterSpacing: '0.05em'
              }}>ADMIN PANEL</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{
          flex: 1,
          padding: '1.5rem 1rem',
          overflowY: 'auto'
        }}>
          {/* Dashboard */}
          <Link
            to="/dashboard"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0.875rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: isActive('/dashboard') && !isBlogSectionActive() ? 'white' : '#d1d5db',
              background: isActive('/dashboard') && !isBlogSectionActive()
                ? 'linear-gradient(135deg, #652C8F 0%, #7e22ce 100%)'
                : 'transparent',
              fontWeight: isActive('/dashboard') && !isBlogSectionActive() ? '600' : '500',
              fontSize: '0.9375rem',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: isActive('/dashboard') && !isBlogSectionActive()
                ? '0 4px 12px rgba(101, 44, 143, 0.4)'
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/dashboard') || isBlogSectionActive()) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.color = 'white';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/dashboard') || isBlogSectionActive()) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#d1d5db';
              }
            }}
          >
            <MdDashboard style={{ marginRight: '0.875rem', fontSize: '1.375rem' }} />
            Dashboard
          </Link>

          {/* Blog Section with Dropdown */}
          <div style={{ marginBottom: '0.5rem' }}>
            <button
              onClick={() => setBlogDropdownOpen(!blogDropdownOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '0.875rem 1rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: isBlogSectionActive() ? 'white' : '#d1d5db',
                background: isBlogSectionActive()
                  ? 'linear-gradient(135deg, #652C8F 0%, #7e22ce 100%)'
                  : 'transparent',
                fontWeight: isBlogSectionActive() ? '600' : '500',
                fontSize: '0.9375rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isBlogSectionActive()
                  ? '0 4px 12px rgba(101, 44, 143, 0.4)'
                  : 'none'
              }}
              onMouseEnter={(e) => {
                if (!isBlogSectionActive()) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.color = 'white';
                }
              }}
              onMouseLeave={(e) => {
                if (!isBlogSectionActive()) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#d1d5db';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <MdArticle style={{ marginRight: '0.875rem', fontSize: '1.375rem' }} />
                Blog
              </div>
              {blogDropdownOpen ? <MdExpandLess /> : <MdExpandMore />}
            </button>

            {/* Dropdown Items */}
            {blogDropdownOpen && (
              <div style={{
                paddingLeft: '1rem',
                marginTop: '0.5rem',
                animation: 'slideDown 0.2s ease-out'
              }}>
                <Link
                  to="/blogs"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    marginBottom: '0.25rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: isActive('/blogs') ? '#a855f7' : '#9ca3af',
                    background: isActive('/blogs') ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                    fontSize: '0.875rem',
                    fontWeight: isActive('/blogs') ? '600' : '500',
                    transition: 'all 0.2s',
                    borderLeft: isActive('/blogs') ? '3px solid #a855f7' : '3px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive('/blogs')) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#d1d5db';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive('/blogs')) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#9ca3af';
                    }
                  }}
                >
                  <MdArticle style={{ marginRight: '0.75rem', fontSize: '1.125rem' }} />
                  All Blogs
                </Link>

                <Link
                  to="/categories"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    marginBottom: '0.25rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: isActive('/categories') ? '#a855f7' : '#9ca3af',
                    background: isActive('/categories') ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                    fontSize: '0.875rem',
                    fontWeight: isActive('/categories') ? '600' : '500',
                    transition: 'all 0.2s',
                    borderLeft: isActive('/categories') ? '3px solid #a855f7' : '3px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive('/categories')) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#d1d5db';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive('/categories')) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#9ca3af';
                    }
                  }}
                >
                  <MdCategory style={{ marginRight: '0.75rem', fontSize: '1.125rem' }} />
                  Categories
                </Link>

                <Link
                  to="/tags"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    marginBottom: '0.25rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: isActive('/tags') ? '#a855f7' : '#9ca3af',
                    background: isActive('/tags') ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                    fontSize: '0.875rem',
                    fontWeight: isActive('/tags') ? '600' : '500',
                    transition: 'all 0.2s',
                    borderLeft: isActive('/tags') ? '3px solid #a855f7' : '3px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive('/tags')) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#d1d5db';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive('/tags')) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#9ca3af';
                    }
                  }}
                >
                  <MdLocalOffer style={{ marginRight: '0.75rem', fontSize: '1.125rem' }} />
                  Tags
                </Link>
              </div>
            )}
          </div>

          {/* Projects */}
          <Link
            to="/projects"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0.875rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: isActive('/projects') ? 'white' : '#d1d5db',
              background: isActive('/projects')
                ? 'linear-gradient(135deg, #652C8F 0%, #7e22ce 100%)'
                : 'transparent',
              fontWeight: isActive('/projects') ? '600' : '500',
              fontSize: '0.9375rem',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: isActive('/projects')
                ? '0 4px 12px rgba(101, 44, 143, 0.4)'
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/projects')) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.color = 'white';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/projects')) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#d1d5db';
              }
            }}
          >
            <MdWork style={{ marginRight: '0.875rem', fontSize: '1.375rem' }} />
            Projects
          </Link>
        </nav>

        {/* User Section */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.5rem',
          background: 'rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{
            marginBottom: '1rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: '0 0 0.5rem 0', fontWeight: '500' }}>Logged in as</p>
            <p style={{ fontWeight: '600', margin: '0 0 0.25rem 0', color: 'white', fontSize: '0.9375rem' }}>{user?.name}</p>
            <p style={{ fontSize: '0.8125rem', color: '#d1d5db', margin: 0 }}>{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn-danger"
            style={{
              width: '100%',
              padding: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.625rem',
              fontSize: '0.9375rem',
              fontWeight: '600'
            }}
          >
            <MdLogout style={{ fontSize: '1.25rem' }} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Top Header */}
        <header style={{
          background: 'white',
          padding: '1rem 2rem',
          borderBottom: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              padding: '0.5rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#6b7280',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f3f4f6';
              e.currentTarget.style.color = '#652C8F';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#6b7280';
            }}
          >
            {sidebarOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              padding: '0.5rem 1rem',
              background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
              color: '#652C8F',
              borderRadius: '8px',
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>
              {user?.name}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ flex: 1, padding: '2rem', background: '#f9fafb' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
