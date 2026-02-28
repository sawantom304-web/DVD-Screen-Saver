const landingPage = document.getElementById('landing-page');
const gamePage = document.getElementById('game-page');
const startBtn = document.getElementById('start-btn');
const quitBtn = document.getElementById('quit-btn');
const dvd = document.getElementById('dvd-container');
const dvdPath = document.querySelector('#dvd-svg path');
const hitsDisplay = document.getElementById('current-hits');
const speedDisplay = document.getElementById('speed-val');
const highScoreDisplay = document.getElementById('high-score-val');

// Game State
let x, y, speedX, speedY;
let baseSpeed = 3;
let speedMultiplier = 1;
let score = 0;
let animationId;

const colors = ['#39ff14', '#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#ffffff'];

// Load high score from local storage
let highScore = localStorage.getItem('dvdHighScore') || 0;
highScoreDisplay.innerText = highScore;

function changeColor() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    dvdPath.setAttribute('fill', randomColor);
}

function update() {
    const sw = window.innerWidth;
    const sh = window.innerHeight;
    const dw = dvd.offsetWidth;
    const dh = dvd.offsetHeight;

    x += speedX * speedMultiplier;
    y += speedY * speedMultiplier;

    let hitX = false;
    let hitY = false;

    // Boundary Logic
    if (x + dw >= sw || x <= 0) {
        speedX *= -1;
        hitX = true;
    }
    if (y + dh >= sh || y <= 0) {
        speedY *= -1;
        hitY = true;
    }

    // Corner Hit Detection
    if (hitX && hitY) {
        score++;
        hitsDisplay.innerText = score;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('dvdHighScore', highScore);
            highScoreDisplay.innerText = highScore;
        }
        // Visual feedback for corner hit
        gamePage.style.backgroundColor = '#222';
        setTimeout(() => gamePage.style.backgroundColor = '#000', 100);
    }

    if (hitX || hitY) changeColor();

    dvd.style.left = x + 'px';
    dvd.style.top = y + 'px';

    animationId = requestAnimationFrame(update);
}

// SPEED BOOST MECHANIC
gamePage.addEventListener('click', () => {
    speedMultiplier += 0.2;
    speedDisplay.innerText = speedMultiplier.toFixed(1) + 'x';
    
    // Mini animation for the speed text
    speedDisplay.style.color = '#ff00ff';
    setTimeout(() => speedDisplay.style.color = '#39ff14', 200);
});

startBtn.addEventListener('click', () => {
    landingPage.classList.add('hidden');
    gamePage.classList.remove('hidden');
    
    // Initial Position and Velocity
    x = Math.random() * (window.innerWidth - 150);
    y = Math.random() * (window.innerHeight - 70);
    speedX = baseSpeed;
    speedY = baseSpeed;
    score = 0;
    speedMultiplier = 1;
    hitsDisplay.innerText = "0";
    speedDisplay.innerText = "1x";
    
    update();
});

quitBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent trigger speed boost when clicking quit
    cancelAnimationFrame(animationId);
    gamePage.classList.add('hidden');
    landingPage.classList.remove('hidden');
});