import React from 'react';

function Cell({ index, cellValue, handleClick }) {
  return (
    <button
      className={`cell ${cellValue ? `filled ${cellValue}` : ''}`}
      onClick={handleClick}
      tabIndex={0}
      aria-label={`Cell ${index}, ${cellValue || 'empty'}`}
      onKeyDown={(e) => {
        if (
          e.key === 'Enter' ||
          e.key === ' ' ||
          e.key === 'ArrowLeft' ||
          e.key === 'ArrowRight'
        ) {
          handleClick();
        }
      }}
    >
      {cellValue === 'X' && (
        <span className="text-x">X</span>
      )}
      {cellValue === 'O' && (
        <span className="text-o">O</span>
      )}
    </button>
  );
}

export default Cell;
