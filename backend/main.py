from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from solver import solve_sudoku

app = FastAPI(title="Sudoku Solver API")

# Configure CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SudokuGrid(BaseModel):
    grid: List[List[int]]

@app.post("/solve")
def solve(data: SudokuGrid):
    grid = data.grid
    
    # Validate grid dimensions
    if len(grid) != 9 or any(len(row) != 9 for row in grid):
        raise HTTPException(status_code=400, detail="Grid must be 9x9")
    
    # Deep copy the grid to avoid modifying the request data directly
    board = [row[:] for row in grid]
    
    if solve_sudoku(board):
        return {"solution": board}
    else:
        raise HTTPException(status_code=400, detail="No solution exists for the given Sudoku puzzle")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Sudoku Solver API"}
