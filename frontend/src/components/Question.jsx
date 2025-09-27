import React from 'react';
import PropTypes from 'prop-types';

function Question({ id, label, helperText, type, options = [], fields = [] }) {
  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return <textarea id={id} name={id} rows={4} />;
      case 'radio':
        return (
          <div className="option-group">
            {options.map((option) => (
              <label key={option.value} className="option">
                <input type="radio" name={id} value={option.value} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      case 'checkboxes':
        return (
          <div className="option-group">
            {options.map((option) => (
              <label key={option.value} className="option">
                <input type="checkbox" name={id} value={option.value} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      case 'grid':
        return (
          <div className="grid-inputs">
            {fields.map((field) => (
              <div key={field.name} className="grid-input">
                <label htmlFor={`${id}-${field.name}`}>{field.label}</label>
                <input id={`${id}-${field.name}`} name={`${id}-${field.name}`} type="text" />
              </div>
            ))}
          </div>
        );
      default:
        return <input id={id} name={id} type="text" />;
    }
  };

  return (
    <div className="question">
      <label htmlFor={type === 'radio' || type === 'checkboxes' || type === 'grid' ? undefined : id}>
        <span className="question-label">{label}</span>
        {helperText ? <span className="helper-text">{helperText}</span> : null}
      </label>
      {renderInput()}
    </div>
  );
}

Question.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  helperText: PropTypes.string,
  type: PropTypes.oneOf(['text', 'textarea', 'radio', 'checkboxes', 'grid']).isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired
    })
  ),
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired
    })
  )
};

export default Question;
