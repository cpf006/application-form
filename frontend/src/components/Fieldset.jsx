import React from 'react';
import PropTypes from 'prop-types';

function Fieldset({ title, children }) {
  return (
    <div className="fieldset">
      <div className="fieldset-header">
        <h3>{title}</h3>
      </div>
      <div className="fieldset-body">{children}</div>
    </div>
  );
}

Fieldset.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node
};

export default Fieldset;
