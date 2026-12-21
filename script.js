const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');
const resetScoreBtn = document.getElementById('reset-score');

let scores = { X: 0, O: 0, draw: 0 };

function updateScoreboard() {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    scoreDrawEl.textContent = scores.draw;
}
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];
function handleCellClick(event) {
    const cell = event.target;
    const index = cell.dataset.index;

    if (board[index] !== '' || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
           const winningPattern = checkWinner();
    if (winningPattern) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
                scores[currentPlayer]++;
        updateScoreboard();
        winningPattern.forEach(i => cells[i].classList.add('win'));
        return;
    }

    if (!board.includes('')) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
                scores.draw++;
        updateScoreboard();
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = "Player X's turn";
    cells.forEach(cell => cell.textContent = '');
        cells.forEach(cell => cell.classList.remove('win'));
}

restartBtn.addEventListener('click', restartGame);
function checkWinner() {
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return pattern;
        }
    }
    return null;
}
resetScoreBtn.addEventListener('click', () => {
    scores = { X: 0, O: 0, draw: 0 };
    updateScoreboard();
    restartGame();
});