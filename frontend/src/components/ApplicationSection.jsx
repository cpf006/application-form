import React from 'react';
import PropTypes from 'prop-types';

function ApplicationSection({ title, description, children }) {
  return (
    <section className="application-section">
      <header>
        <h2>{title}</h2>
        <p>{description}</p>
      </header>
      <div className="section-content">{children}</div>
    </section>
  );
}

ApplicationSection.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  children: PropTypes.node
};

export default ApplicationSection;
