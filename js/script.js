const caro_cells = document.querySelectorAll(".container td");

const GAME_TITLE = document.querySelector("#game-title");

var isPlayer1Turn = true; // 

const ROW_TOTAL_NUM = 10;
const COL_TOTAL_NUM = 10;

var isGameOver = false;

const gameMap = [];

for (let i = 0;i < ROW_TOTAL_NUM;++i) {
    let row = [];
    for (let j = 0;j < COL_TOTAL_NUM;++j) {
        row.push(''); 
    }
    gameMap.push(row);
}

function checkVertical(i,j) {
    let l;
    for (l = j;l - 1 >= 0 && gameMap[i][l - 1] == gameMap[i][j];--l);
    let r;
    for (r = j + 1;r < COL_TOTAL_NUM && gameMap[i][r] == gameMap[i][j];++r);
    console.log(l,r);
    return r - l == 5;
}

function checkHorizontal(i,j) {
    let u;
    for (u = i;u - 1 >= 0 && gameMap[u-1][j] == gameMap[i][j];--u);
    let b;
    for (b = i + 1;b < ROW_TOTAL_NUM && gameMap[b][j] == gameMap[i][j];++b);
    return b - u == 5;
}

function checkDiagonal_1(i,j) {
    let cnt = 0;
    let k = 0;
    while (cnt < 5 && i + k < ROW_TOTAL_NUM && j + k < COL_TOTAL_NUM) {
        if (gameMap[i + k][j + k] != gameMap[i][j]) break;
        ++cnt;
        ++k;
    }
    k = 1;
    while (cnt < 5 && i - k >= 0 && j - k >= 0) {
        if (gameMap[i - k][j - k] != gameMap[i][j]) break;
        ++cnt;
        ++k;
    }
    return cnt == 5;
}

function checkDiagonal_2(i,j) {
    let cnt = 0;
    let k = 0;
    while (cnt < 5 && i + k < ROW_TOTAL_NUM && j - k < COL_TOTAL_NUM) {
        if (gameMap[i + k][j - k] != gameMap[i][j]) break;
        ++cnt;
        ++k;
    }
    k = 1;
    while (cnt < 5 && i - k >= 0 && j - k >= 0) {
        if (gameMap[i - k][j + k] != gameMap[i][j]) break;
        ++cnt;
        ++k;
    }
    return cnt == 5;
}

function checkGameState(i,j) {
    return checkVertical(i,j) || checkHorizontal(i,j) || checkDiagonal_1(i,j) || checkDiagonal_2(i,j);
}

for (let i = 0;i < ROW_TOTAL_NUM * COL_TOTAL_NUM;++i) {
    let cell = caro_cells[i];
    cell.onclick = function () {
        if (this.classList.length === 0 && !isGameOver) {
            let mark = isPlayer1Turn ? 'x' : 'o'
            this.classList.add(mark);
            let rowPos = Math.floor(i / COL_TOTAL_NUM);
            let colPos = i % COL_TOTAL_NUM;
            gameMap[rowPos][colPos] = mark;
            if (checkGameState(rowPos,colPos)) {
                alert(isPlayer1Turn ? "Player 1 win" : "Player 2 win");
                isGameOver = true;
            } else {
                isPlayer1Turn = !isPlayer1Turn;
                GAME_TITLE.innerHTML = isPlayer1Turn ? "PLAYER 1 (X) TURN" : "PLAYER 2 (O) turn";
            }
        }
    }
}
