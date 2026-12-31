export function createInitialState() {
  const back = ["R","N","B","Q","K","B","N","R"];
  const board = Array(64).fill(null);
  for (let column = 0; column < 8; column += 1) {
    board[column] = "b" + back[column];
    board[8 + column] = "bP";
    board[48 + column] = "wP";
    board[56 + column] = "w" + back[column];
  }
  return { board, turn:"w", enPassant:null, castling:{w:{king:true,queen:true},b:{king:true,queen:true}}, outcome:null,winner:null };
}

function colorOf(piece) { return piece ? piece[0] : null; }
function typeOf(piece) { return piece ? piece[1] : null; }
function opponent(color) { return color === "w" ? "b" : "w"; }
function inBounds(row,column) { return row >= 0 && row < 8 && column >= 0 && column < 8; }

export function isSquareAttacked(board, index, byColor) {
  const row = Math.floor(index / 8);
  const column = index % 8;
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const from = r * 8 + c;
      const piece = board[from];
      if (!piece || colorOf(piece) !== byColor) continue;
      const type = typeOf(piece);
      const dr = row - r;
      const dc = column - c;
      if (type === "P" && ((byColor === "w" && dr === -1) || (byColor === "b" && dr === 1)) && Math.abs(dc) === 1) return true;
      if (type === "N" && ((Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2))) return true;
      if (type === "K" && Math.max(Math.abs(dr), Math.abs(dc)) === 1) return true;
      if (type === "B" || type === "R" || type === "Q") {
        const diagonal = Math.abs(dr) === Math.abs(dc) && dr !== 0;
        const straight = (dr === 0 || dc === 0) && (dr !== 0 || dc !== 0);
        if (!((type === "B" && diagonal) || (type === "R" && straight) || (type === "Q" && (diagonal || straight)))) continue;
        const stepR = Math.sign(dr);
        const stepC = Math.sign(dc);
        let r2 = r + stepR;
        let c2 = c + stepC;
        let clear = true;
        while (r2 !== row || c2 !== column) {
          if (board[r2 * 8 + c2]) { clear = false; break; }
          r2 += stepR;
          c2 += stepC;
        }
        if (clear) return true;
      }
    }
  }
  return false;
}

export function isInCheck(state, color = state.turn) {
  const king = color + "K";
  const index = state.board.indexOf(king);
  return index !== -1 && isSquareAttacked(state.board, index, opponent(color));
}

function addSliding(board, from, row, column, rowStep, columnStep, color, actions) {
  let r = row + rowStep;
  let c = column + columnStep;
  while (inBounds(r,c)) {
    const to = r * 8 + c;
    if (!board[to]) actions.push({ from, to, promotion:null, castle:false, ep:false });
    else {
      if (colorOf(board[to]) !== color) actions.push({ from, to, promotion:null, castle:false, ep:false });
      break;
    }
    r += rowStep;
    c += columnStep;
  }
}

function pseudoMoves(state, from) {
  const board = state.board;
  const piece = board[from];
  if (!piece) return [];
  const color = colorOf(piece);
  const type = typeOf(piece);
  const row = Math.floor(from / 8);
  const column = from % 8;
  const actions = [];
  const addPawnMove = (to) => {
    const toRow = Math.floor(to / 8);
    if (toRow === 0 || toRow === 7) {
      for (const promotion of ["Q","R","B","N"]) actions.push({ from, to, promotion, castle:false, ep:false });
    } else actions.push({ from, to, promotion:null, castle:false, ep:false });
  };
  if (type === "P") {
    const direction = color === "w" ? -1 : 1;
    const startRow = color === "w" ? 6 : 1;
    const oneRow = row + direction;
    if (inBounds(oneRow,column) && !board[oneRow * 8 + column]) {
      addPawnMove(oneRow * 8 + column);
      const twoRow = row + direction * 2;
      if (row === startRow && !board[twoRow * 8 + column]) addPawnMove(twoRow * 8 + column);
    }
    for (const dc of [-1,1]) {
      const c = column + dc;
      const r = row + direction;
      if (!inBounds(r,c)) continue;
      const to = r * 8 + c;
      if (board[to] && colorOf(board[to]) !== color) addPawnMove(to);
      if (state.enPassant === to) actions.push({ from, to, promotion:null, castle:false, ep:true });
    }
  } else if (type === "N") {
    for (const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const r = row + dr, c = column + dc;
      if (!inBounds(r,c)) continue;
      const to = r * 8 + c;
      if (!board[to] || colorOf(board[to]) !== color) actions.push({ from, to, promotion:null, castle:false, ep:false });
    }
  } else if (type === "B" || type === "R" || type === "Q") {
    const steps = type === "B" ? [[-1,-1],[-1,1],[1,-1],[1,1]]
      : type === "R" ? [[-1,0],[1,0],[0,-1],[0,1]]
      : [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
    for (const [dr,dc] of steps) addSliding(board, from, row, column, dr, dc, color, actions);
  } else if (type === "K") {
    for (let dr=-1; dr<=1; dr+=1) for (let dc=-1; dc<=1; dc+=1) {
      if (!dr && !dc) continue;
      const r=row+dr,c=column+dc;
      if (!inBounds(r,c)) continue;
      const to=r*8+c;
      if (!board[to] || colorOf(board[to]) !== color) actions.push({ from,to,promotion:null,castle:false,ep:false });
    }
    if (!isInCheck({ ...state, board }, color)) {
      const home = color === "w" ? 56 : 0;
      if (column === 4 && row === Math.floor(home/8)) {
        if (state.castling[color].king && board[home+7] === color+"R" &&
            !board[home+5] && !board[home+6] &&
            !isSquareAttacked(board,home+5,opponent(color)) &&
            !isSquareAttacked(board,home+6,opponent(color))) actions.push({from,to:home+6,promotion:null,castle:"king",ep:false});
        if (state.castling[color].queen && board[home] === color+"R" &&
            !board[home+1] && !board[home+2] && !board[home+3] &&
            !isSquareAttacked(board,home+3,opponent(color)) &&
            !isSquareAttacked(board,home+2,opponent(color))) actions.push({from,to:home+2,promotion:null,castle:"queen",ep:false});
      }
    }
  }
  return actions;
}

function makeMoveUnchecked(state, action) {
  const board = state.board.slice();
  const piece = board[action.from];
  board[action.from] = null;
  if (action.ep) {
    const pawnRow = Math.floor(action.to / 8);
    const captured = piece[0] === "w" ? pawnRow + 1 : pawnRow - 1;
    board[captured * 8 + (action.to % 8)] = null;
  }
  board[action.to] = action.promotion ? piece[0] + action.promotion : piece;
  if (action.castle === "king") {
    const row = Math.floor(action.from / 8);
    board[row * 8 + 5] = board[row * 8 + 7];
    board[row * 8 + 7] = null;
  } else if (action.castle === "queen") {
    const row = Math.floor(action.from / 8);
    board[row * 8 + 3] = board[row * 8];
    board[row * 8] = null;
  }
  const castling = {
    w: { king: state.castling.w.king, queen: state.castling.w.queen },
    b: { king: state.castling.b.king, queen: state.castling.b.queen }
  };
  if (piece === "wK") { castling.w.king = false; castling.w.queen = false; }
  if (piece === "bK") { castling.b.king = false; castling.b.queen = false; }
  if (action.from === 56) castling.w.queen = false;
  if (action.from === 63) castling.w.king = false;
  if (action.from === 0) castling.b.queen = false;
  if (action.from === 7) castling.b.king = false;
  let enPassant = null;
  if (typeOf(piece) === "P" && Math.abs(action.to - action.from) === 16) {
    enPassant = (action.from + action.to) / 2;
  }
  return {
    board,
    turn: opponent(state.turn),
    enPassant,
    castling,
    outcome:null,
    winner:null
  };
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const actions = [];
  for (let from = 0; from < 64; from += 1) {
    if (colorOf(state.board[from]) !== state.turn) continue;
    for (const action of pseudoMoves(state, from)) {
      const next = makeMoveUnchecked(state, action);
      if (!isInCheck(next, state.turn)) actions.push(action);
    }
  }
  return actions;
}

export function applyAction(state, action) {
  if (state.outcome) throw new Error("The game is already over");
  const legal = getLegalActions(state).find((candidate) =>
    candidate.from === action?.from &&
    candidate.to === action?.to &&
    (candidate.promotion || null) === (action?.promotion || null));
  if (!legal) throw new Error("That move is illegal");
  const next = makeMoveUnchecked(state, legal);
  const result = evaluateState(next);
  return { ...next, outcome: result.outcome, winner: result.winner };
}

export function evaluateState(state) {
  const actions = getLegalActions(state);
  if (actions.length) return { outcome:null, winner:null };
  if (isInCheck(state, state.turn)) return { outcome:"win", winner:opponent(state.turn) };
  return { outcome:"draw", winner:null };
}

function materialScore(state) {
  const values = { P:100,N:320,B:330,R:500,Q:900,K:20000 };
  let score = 0;
  for (const piece of state.board) {
    if (!piece) continue;
    const value = values[typeOf(piece)];
    score += piece[0] === "w" ? value : -value;
  }
  return score;
}

export function chooseComputerMove(state, difficulty = "easy", random = Math.random) {
  const actions = getLegalActions(state);
  if (!actions.length) return null;
  if (difficulty === "easy") return actions[Math.floor(random() * actions.length)];
  let best = state.turn === "w" ? -Infinity : Infinity;
  let candidates = [];
  for (const action of actions) {
    const next = makeMoveUnchecked(state, action);
    const score = materialScore(next);
    if (state.turn === "w" && score > best) { best=score;candidates=[action]; }
    if (state.turn === "b" && score < best) { best=score;candidates=[action]; }
    if (score === best) candidates.push(action);
  }
  return candidates[Math.floor(random() * candidates.length)] || actions[Math.floor(random() * actions.length)];
}
