export type PlayerMark = 'P1' | 'P2';
export type CellValue = PlayerMark | null;

export interface XOGameState {
  board: CellValue[];
  currentTurn: PlayerMark;
  winner: PlayerMark | 'DRAW' | null;
  winningLine: number[] | null;
  scores: {
    P1: number;
    P2: number;
  };
}

const WIN_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function createInitialXOState(): XOGameState {
  return {
    board: Array(9).fill(null),
    currentTurn: 'P1',
    winner: null,
    winningLine: null,
    scores: { P1: 0, P2: 0 },
  };
}

export function evaluateBoard(
  board: CellValue[]
): { winner: PlayerMark | 'DRAW' | null; winningLine: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningLine: line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'DRAW', winningLine: null };
  }
  return { winner: null, winningLine: null };
}

export function playXOMove(state: XOGameState, index: number): XOGameState {
  if (index < 0 || index > 8) return state;
  if (state.winner !== null || state.board[index] !== null) {
    return state;
  }

  const nextBoard = [...state.board];
  nextBoard[index] = state.currentTurn;
  const { winner, winningLine } = evaluateBoard(nextBoard);

  const nextScores = { ...state.scores };
  if (winner === 'P1' || winner === 'P2') {
    nextScores[winner] += 1;
  }

  return {
    board: nextBoard,
    currentTurn: winner ? state.currentTurn : state.currentTurn === 'P1' ? 'P2' : 'P1',
    winner,
    winningLine,
    scores: nextScores,
  };
}

export function playAgainXO(state: XOGameState): XOGameState {
  return {
    board: Array(9).fill(null),
    currentTurn: 'P1',
    winner: null,
    winningLine: null,
    scores: { ...state.scores },
  };
}

export function resetScoresXO(): XOGameState {
  return createInitialXOState();
}
