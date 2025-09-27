import React from 'react';

function HeaderActions() {
  return (
    <div className="header-actions">
      <a className="text-link" href="#">
        Property information
      </a>
      <button type="button" className="btn secondary">
        Exit and save as draft
      </button>
      <button type="button" className="btn primary">
        Continue
      </button>
    </div>
  );
}

export default HeaderActions;
