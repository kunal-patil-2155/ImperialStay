import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ChevronRight, Home } from 'lucide-react';

export const AppLayout = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        
        {/* Dynamic Breadcrumb Bar */}
        <div
          style={{
            padding: '12px 28px 0 28px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Home size={14} /> Home
          </Link>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return (
              <React.Fragment key={name}>
                <ChevronRight size={12} />
                {isLast ? (
                  <span style={{ color: 'var(--gold-primary)', fontWeight: 600, textTransform: 'capitalize' }}>
                    {name.replace('-', ' ')}
                  </span>
                ) : (
                  <Link to={routeTo} style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                    {name.replace('-', ' ')}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Page Content Container */}
        <main className="page-container animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
