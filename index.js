console.log("js loaded");

let box1 = document.querySelector("#box1");
let box2 = document.querySelector("#box2");
let box3 = document.querySelector("#box3");
let box4 = document.querySelector("#box4");
let box5 = document.querySelector("#box5");
let box6 = document.querySelector("#box6");
let box7 = document.querySelector("#box7");
let box8 = document.querySelector("#box8");
let box9 = document.querySelector("#box9");

let restartBtn = document.querySelector("#restartBtn");
let turnText = document.querySelector("#turnText");

let img1 = document.createElement("img");
let img2 = document.createElement("img");
let img3 = document.createElement("img");
let img4 = document.createElement("img");
let img5 = document.createElement("img");
let img6 = document.createElement("img");
let img7 = document.createElement("img");
let img8 = document.createElement("img");
let img9 = document.createElement("img");

let result = document.querySelector("#result");

let turn = 1;
let count = 0;
let gameOver = false;

let arr = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

let status = [[], [], [], [], [], [], [], [], []];

function updateTurnUI() {
  if (turn == 1) {
    turnText.innerHTML = "Turn: Player O";
  } else {
    turnText.innerHTML = "Turn: Bot X";
  }
}

function check(arr) {
  for (let i = 0; i < 3; i++) {
    if (arr[i][0] != 0 && arr[i][0] == arr[i][1] && arr[i][1] == arr[i][2]) {
      return arr[i][0];
    }

    if (arr[0][i] != 0 && arr[0][i] == arr[1][i] && arr[1][i] == arr[2][i]) {
      return arr[0][i];
    }
  }

  if (arr[0][0] != 0 && arr[0][0] == arr[1][1] && arr[1][1] == arr[2][2]) {
    return arr[0][0];
  }

  if (arr[0][2] != 0 && arr[0][2] == arr[1][1] && arr[1][1] == arr[2][0]) {
    return arr[0][2];
  }

  return 0;
}

function isFull(arr) {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (arr[i][j] == 0) return false;
    }
  }
  return true;
}

function minimax(board, isBotTurn) {
  let winner = check(board);

  if (winner == 2) return 10;
  if (winner == 1) return -10;
  if (isFull(board)) return 0;

  if (isBotTurn) {
    let best = -1000;

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] == 0) {
          board[i][j] = 2;
          best = Math.max(best, minimax(board, false));
          board[i][j] = 0;
        }
      }
    }

    return best;
  } else {
    let best = 1000;

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] == 0) {
          board[i][j] = 1;
          best = Math.min(best, minimax(board, true));
          board[i][j] = 0;
        }
      }
    }

    return best;
  }
}

function bestMove(board) {
  let bestScore = -1000;
  let move = { i: -1, j: -1 };

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] == 0) {
        board[i][j] = 2;
        let score = minimax(board, false);
        board[i][j] = 0;

        if (score > bestScore) {
          bestScore = score;
          move.i = i;
          move.j = j;
        }
      }
    }
  }

  return move;
}

function botPlay() {
  if (gameOver) return;
  if (check(arr) != 0) return;
  if (count >= 9) return;

  let move = bestMove(arr);

  if (move.i == -1 || move.j == -1) return;

  arr[move.i][move.j] = 2;
  count++;

  if (move.i == 0 && move.j == 0) {
    img1.setAttribute("src", "assets/close.png");
    box1.append(img1);
    status[0][1] = 1;
  } else if (move.i == 0 && move.j == 1) {
    img2.setAttribute("src", "assets/close.png");
    box2.append(img2);
    status[1][1] = 1;
  } else if (move.i == 0 && move.j == 2) {
    img3.setAttribute("src", "assets/close.png");
    box3.append(img3);
    status[2][1] = 1;
  } else if (move.i == 1 && move.j == 0) {
    img4.setAttribute("src", "assets/close.png");
    box4.append(img4);
    status[3][1] = 1;
  } else if (move.i == 1 && move.j == 1) {
    img5.setAttribute("src", "assets/close.png");
    box5.append(img5);
    status[4][1] = 1;
  } else if (move.i == 1 && move.j == 2) {
    img6.setAttribute("src", "assets/close.png");
    box6.append(img6);
    status[5][1] = 1;
  } else if (move.i == 2 && move.j == 0) {
    img7.setAttribute("src", "assets/close.png");
    box7.append(img7);
    status[6][1] = 1;
  } else if (move.i == 2 && move.j == 1) {
    img8.setAttribute("src", "assets/close.png");
    box8.append(img8);
    status[7][1] = 1;
  } else if (move.i == 2 && move.j == 2) {
    img9.setAttribute("src", "assets/close.png");
    box9.append(img9);
    status[8][1] = 1;
  }

  if (check(arr) == 2) {
    result.innerHTML = "Bot Wins";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turn = 1;
  updateTurnUI();
}

// ==================== USER EVENTLISTENERS ====================

box1.addEventListener("click", () => {
  if (gameOver) return;
  if (status[0][1] == 1 || turn != 1) return;

  img1.setAttribute("src", "assets/o.png");
  box1.append(img1);

  turn = 2;
  arr[0][0] = 1;
  status[0][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box2.addEventListener("click", () => {
  if (gameOver) return;
  if (status[1][1] == 1 || turn != 1) return;

  img2.setAttribute("src", "assets/o.png");
  box2.append(img2);

  turn = 2;
  arr[0][1] = 1;
  status[1][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box3.addEventListener("click", () => {
  if (gameOver) return;
  if (status[2][1] == 1 || turn != 1) return;

  img3.setAttribute("src", "assets/o.png");
  box3.append(img3);

  turn = 2;
  arr[0][2] = 1;
  status[2][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box4.addEventListener("click", () => {
  if (gameOver) return;
  if (status[3][1] == 1 || turn != 1) return;

  img4.setAttribute("src", "assets/o.png");
  box4.append(img4);

  turn = 2;
  arr[1][0] = 1;
  status[3][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box5.addEventListener("click", () => {
  if (gameOver) return;
  if (status[4][1] == 1 || turn != 1) return;

  img5.setAttribute("src", "assets/o.png");
  box5.append(img5);

  turn = 2;
  arr[1][1] = 1;
  status[4][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box6.addEventListener("click", () => {
  if (gameOver) return;
  if (status[5][1] == 1 || turn != 1) return;

  img6.setAttribute("src", "assets/o.png");
  box6.append(img6);

  turn = 2;
  arr[1][2] = 1;
  status[5][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box7.addEventListener("click", () => {
  if (gameOver) return;
  if (status[6][1] == 1 || turn != 1) return;

  img7.setAttribute("src", "assets/o.png");
  box7.append(img7);

  turn = 2;
  arr[2][0] = 1;
  status[6][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box8.addEventListener("click", () => {
  if (gameOver) return;
  if (status[7][1] == 1 || turn != 1) return;

  img8.setAttribute("src", "assets/o.png");
  box8.append(img8);

  turn = 2;
  arr[2][1] = 1;
  status[7][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

box9.addEventListener("click", () => {
  if (gameOver) return;
  if (status[8][1] == 1 || turn != 1) return;

  img9.setAttribute("src", "assets/o.png");
  box9.append(img9);

  turn = 2;
  arr[2][2] = 1;
  status[8][1] = 1;
  count++;

  updateTurnUI();

  if (check(arr) == 1) {
    result.innerHTML = "You Win";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  } else if (check(arr) == 0 && count == 9) {
    result.innerHTML = "Draw";
    gameOver = true;
    turnText.innerHTML = "Game Over";
    return;
  }

  turnText.innerHTML = "Bot Thinking...";

  setTimeout(() => {
    botPlay(); // correct function name
  }, 1000); // 1 second delay
});

// ==================== RESTART BUTTON ====================

restartBtn.addEventListener("click", () => {
  arr = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  status = [[], [], [], [], [], [], [], [], []];

  turn = 1;
  count = 0;
  gameOver = false;

  result.innerHTML = "";

  box1.innerHTML = "";
  box2.innerHTML = "";
  box3.innerHTML = "";
  box4.innerHTML = "";
  box5.innerHTML = "";
  box6.innerHTML = "";
  box7.innerHTML = "";
  box8.innerHTML = "";
  box9.innerHTML = "";

  updateTurnUI();
});

updateTurnUI();
