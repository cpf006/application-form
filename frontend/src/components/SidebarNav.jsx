import React from 'react';
import PropTypes from 'prop-types';

function SidebarNav({ items, activeItem }) {
  return (
    <nav className="sidebar-nav" aria-label="Application steps">
      <ol>
        {items.map((item) => (
          <li key={item} className={item === activeItem ? 'active' : ''}>
            <a href="#" aria-current={item === activeItem ? 'step' : undefined}>
              {item}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

SidebarNav.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeItem: PropTypes.string.isRequired
};

export default SidebarNav;
