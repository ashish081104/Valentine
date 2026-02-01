// Create falling hearts
const heartsRain = document.querySelector('.hearts-rain');
const heartEmojis = ['💗', '💖', '💕', '💓', '💝', '💘', '❤️', '💞'];

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsRain.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts continuously
setInterval(createHeart, 300);

// Create confetti
const confettiContainer = document.querySelector('.confetti');
const colors = ['#ff6b9d', '#ffd700', '#00ff00', '#00bfff', '#ff69b4', '#ffffff'];

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confetti.style.animationDelay = Math.random() * 2 + 's';
    confettiContainer.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Create confetti continuously
setInterval(createConfetti, 100);

// Initial burst
for (let i = 0; i < 50; i++) {
    setTimeout(createHeart, i * 50);
    setTimeout(createConfetti, i * 30);
}
