const board = document.getElementById('board');
const cells = document.querySelectorAll('[data-cell]');
const restartButton = document.getElementById('restartButton');
const message = document.getElementById('message');

let currentPlayer = 'x';
let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWin() {
    return winningCombinations.some(combination => {
        return combination.every(index => {
            return cells[index].classList.contains(currentPlayer);
        });
    });
}

function checkDraw() {
    return [...cells].every(cell => {
        return cell.classList.contains('x') || cell.classList.contains('o');
    });
}

function handleClick(e) {
    const cell = e.target;
    if (cell.classList.contains('x') || cell.classList.contains('o') || !gameActive) {
        return;
    }
    cell.classList.add(currentPlayer);
    if (checkWin()) {
        message.textContent = `${currentPlayer.toUpperCase()} wins!`;
        gameActive = false;
        return;
    }
    if (checkDraw()) {
        message.textContent = 'Draw!';
        gameActive = false;
        return;
    }
    currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
    message.textContent = `Player ${currentPlayer.toUpperCase()}'s turn`;
}

function restartGame() {
    cells.forEach(cell => {
        cell.classList.remove('x', 'o');
    });
    currentPlayer = 'x';
    gameActive = true;
    message.textContent = `Player ${currentPlayer.toUpperCase()}'s turn`;
}

cells.forEach(cell => {
    cell.addEventListener('click', handleClick);
});

restartButton.addEventListener('click', restartGame);

message.textContent = `Player ${currentPlayer.toUpperCase()}'s turn`;