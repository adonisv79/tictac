import React from 'react'

function Cell({ index, cellValue, handleClick }) {
  return (
    <button
      className={`cell ${cellValue ? `filled ${cellValue}` : ''}`}
      onClick={handleClick}
      tabIndex={0}
      aria-label={`Cell ${index}, ${cellValue || 'empty'} (${xNext ? 'X' : 'O'}'
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick()
        }
      }}
    >
      {cellValue && (
        <span className={`${cellValue === 'X' ? 'text-x' : 'text-o'}`}>
          {cellValue}
        </span>
      )}
    </button>
  )
}

export default Cell
