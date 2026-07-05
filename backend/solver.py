def is_valid(board, row, col, num):
    # Check if 'num' is not in the current row
    for x in range(9):
        if board[row][x] == num:
            return False
            
    # Check if 'num' is not in the current column
    for x in range(9):
        if board[x][col] == num:
            return False
            
    # Check if 'num' is not in the current 3x3 box
    start_row = row - row % 3
    start_col = col - col % 3
    for i in range(3):
        for j in range(3):
            if board[i + start_row][j + start_col] == num:
                return False
                
    return True

def solve_sudoku(board):
    for i in range(9):
        for j in range(9):
            if board[i][j] == 0:
                for num in range(1, 10):
                    if is_valid(board, i, j, num):
                        board[i][j] = num
                        if solve_sudoku(board):
                            return True
                        board[i][j] = 0
                return False
    return True
