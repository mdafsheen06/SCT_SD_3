import React from 'react';

const SudokuGrid = ({ grid, onCellChange, initialGrid }) => {
  const handleChange = (row, col, value) => {
    // Only allow digits 1-9 or empty string
    if (value === '' || /^[1-9]$/.test(value)) {
      onCellChange(row, col, value === '' ? 0 : parseInt(value));
    }
  };

  return (
    <div className="sudoku-container">
      <div className="sudoku-header">SUDOKU SOLVER PRO</div>
      <div className="sudoku-grid">
        {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          const isInitial = initialGrid && initialGrid[rowIndex][colIndex] !== 0;
          const isRowEnd = (rowIndex + 1) % 3 === 0 && rowIndex !== 8;
          
          return (
            <input
              key={`${rowIndex}-${colIndex}`}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={cell === 0 ? '' : cell}
              onChange={(e) => handleChange(rowIndex, colIndex, e.target.value)}
              className={`sudoku-cell ${isInitial ? 'initial' : ''} ${isRowEnd ? 'row-end' : ''}`}
              readOnly={isInitial}
            />
          );
        })
      )}
      </div>
    </div>
  );
};

export default SudokuGrid;
