import React from 'react';

function SearchBar({ keyword, onKeywordChange, placeholder = 'Cari catatan...' }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder}
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
