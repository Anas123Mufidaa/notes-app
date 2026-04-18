import React from 'react';

function LoadingIndicator() {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <p className="loading-text">Memuat...</p>
      </div>
    </div>
  );
}

export default LoadingIndicator;
