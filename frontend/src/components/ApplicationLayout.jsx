import React from 'react';
import PropTypes from 'prop-types';
import SidebarNav from './SidebarNav.jsx';
import HeaderActions from './HeaderActions.jsx';

function ApplicationLayout({ navItems, activeItem, children }) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="sidebar-header">
          <h1>New Application</h1>
        </div>
        <SidebarNav items={navItems} activeItem={activeItem} />
      </aside>
      <main className="app-main">
        <header className="app-header">
          <nav className="breadcrumbs">
            <a href="#">Property information</a>
            <span aria-hidden="true">/</span>
            <span className="active">Project information</span>
          </nav>
          <HeaderActions />
        </header>
        <div className="app-content">{children}</div>
      </main>
    </div>
  );
}

ApplicationLayout.propTypes = {
  navItems: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeItem: PropTypes.string.isRequired,
  children: PropTypes.node
};

export default ApplicationLayout;
