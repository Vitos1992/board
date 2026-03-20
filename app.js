const board = document.querySelector('#board');
const SQUARE_NUMBER = 500;
const colors = ['#e74c3c', '#8e44ad', '#3498db', '#e67e22', '#2ecc71'];

for (let i = 0; i < SQUARE_NUMBER; i++) {
    const square = document.createElement('div');
    square.classList.add('square');

    square.addEventListener('mouseover', () =>
        setColor(square));

    square.addEventListener('mouseleave', () =>
        removeColor(square));

    board.append(square);
}

function setColor(e) {
    const color = getRendemColors();
    e.style.backgroundColor = color;
    e.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`;
}

function removeColor(e) {
    e.style.backgroundColor = '#1d1d1d';
    e.style.boxShadow = `0 0 2px #000`
}

function getRendemColors() {
    const index = Math.floor(Math.random() * colors.length);

    return colors[index];
}