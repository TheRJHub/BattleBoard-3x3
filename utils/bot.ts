type Player = "X" | "O" | null;

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

const checkWinner = (board: Player[]) => {
  for (let combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(cell => cell !== null)) return "draw";
  return null;
};

const randomMove = (board: Player[]) => {
  const empty = board
    .map((val, i) => (val === null ? i : null))
    .filter(v => v !== null) as number[];

  return empty[Math.floor(Math.random() * empty.length)];
};

const mediumMove = (board: Player[]) => {
  for (let combo of winningCombos) {
    const [a,b,c] = combo;
    const line = [board[a], board[b], board[c]];

    if (line.filter(v => v === "X").length === 2 &&
        line.includes(null)) {
      return combo[line.indexOf(null)];
    }
  }

  return randomMove(board);
};

const minimax = (board: Player[], depth: number, isMax: boolean) => {
  const result = checkWinner(board);

  if (result === "O") return 10 - depth;
  if (result === "X") return depth - 10;
  if (result === "draw") return 0;

  if (isMax) {
    let best = -Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = "O";
        best = Math.max(best, minimax(board, depth + 1, false));
        board[i] = null;
      }
    });
    return best;
  } else {
    let best = Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = "X";
        best = Math.min(best, minimax(board, depth + 1, true));
        board[i] = null;
      }
    });
    return best;
  }
};

const hardMove = (board: Player[]) => {
  let bestScore = -Infinity;
  let move = 0;

  board.forEach((cell, i) => {
    if (!cell) {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = null;

      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  });

  return move;
};

export const botMove = (
  board: Player[],
  difficulty: "easy" | "medium" | "hard"
) => {
  if (difficulty === "easy") return randomMove(board);
  if (difficulty === "medium") return mediumMove(board);
  return hardMove(board);
};