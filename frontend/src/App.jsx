import React, { useState } from 'react';
import axios from 'axios';
import SudokuGrid from './components/SudokuGrid';

const API_URL = 'http://localhost:8000';

const createEmptyGrid = () => Array(9).fill(null).map(() => Array(9).fill(0));

const easyPuzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

const mediumPuzzle = [
  [0, 0, 0, 2, 6, 0, 7, 0, 1],
  [6, 8, 0, 0, 7, 0, 0, 9, 0],
  [1, 9, 0, 0, 0, 4, 5, 0, 0],
  [8, 2, 0, 1, 0, 0, 0, 4, 0],
  [0, 0, 4, 6, 0, 2, 9, 0, 0],
  [0, 5, 0, 0, 0, 3, 0, 2, 8],
  [0, 0, 9, 3, 0, 0, 0, 7, 4],
  [0, 4, 0, 0, 5, 0, 0, 3, 6],
  [7, 0, 3, 0, 1, 8, 0, 0, 0]
];

const hardPuzzle = [
  [0, 2, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 6, 0, 0, 0, 0, 3],
  [0, 7, 4, 0, 8, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 3, 0, 0, 2],
  [0, 8, 0, 0, 4, 0, 0, 1, 0],
  [6, 0, 0, 5, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 7, 8, 0],
  [5, 0, 0, 0, 0, 9, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 4, 0]
];

function App() {
  const [grid, setGrid] = useState(easyPuzzle);
  const [initialGrid, setInitialGrid] = useState(easyPuzzle);
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCellChange = (row, col, value) => {
    const newGrid = [...grid];
    newGrid[row] = [...newGrid[row]];
    newGrid[row][col] = value;
    setGrid(newGrid);
    
    // Update initial grid to match user input for locking cells
    const newInitial = [...initialGrid];
    newInitial[row] = [...newInitial[row]];
    newInitial[row][col] = value;
    setInitialGrid(newInitial);
    
    setStatus('');
  };

  const handleSolve = async () => {
    setLoading(true);
    setStatus('Solving...');
    setIsError(false);
    
    try {
      const response = await axios.post(`${API_URL}/solve`, { grid });
      setGrid(response.data.solution);
      setStatus('Solved successfully!');
      setIsError(false);
    } catch (error) {
      console.error('Error solving sudoku:', error);
      setStatus(error.response?.data?.detail || 'Failed to solve. Invalid puzzle.');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const loadPuzzle = (puzzle) => {
    setGrid(puzzle);
    setInitialGrid(puzzle);
    setStatus('Puzzle loaded.');
    setIsError(false);
  };

  return (
    <div className="app-container">
      
      <SudokuGrid 
        grid={grid} 
        onCellChange={handleCellChange}
        initialGrid={initialGrid}
      />
      
      <div className="controls">
        <button className="btn btn-secondary" onClick={() => loadPuzzle(easyPuzzle)} disabled={loading}>
          Easy
        </button>
        <button className="btn btn-secondary" onClick={() => loadPuzzle(mediumPuzzle)} disabled={loading}>
          Medium
        </button>
        <button className="btn btn-secondary" onClick={() => loadPuzzle(hardPuzzle)} disabled={loading}>
          Hard
        </button>
        <button className="btn btn-primary" onClick={handleSolve} disabled={loading}>
          {loading ? 'Solving...' : 'Solve'}
        </button>
      </div>

      <div className={`status-message ${isError ? 'status-error' : 'status-success'}`}>
        {status}
      </div>
    </div>
  );
}

export default App;
