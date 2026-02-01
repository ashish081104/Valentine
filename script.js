const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Initialize No button position
function initNoButton() {
    const buttonsContainer = document.querySelector('.buttons');
    const rect = buttonsContainer.getBoundingClientRect();
    noBtn.style.left = (rect.right - noBtn.offsetWidth - 20) + 'px';
    noBtn.style.top = rect.top + 'px';
}

// Call on load
window.addEventListener('load', initNoButton);
window.addEventListener('resize', initNoButton);

// Yes button click - go to celebration page
yesBtn.addEventListener('click', () => {
    window.location.href = 'celebration.html';
});

// No button - move away from cursor/touch
function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 50;
    const maxY = window.innerHeight - noBtn.offsetHeight - 50;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Desktop - mouseover
noBtn.addEventListener('mouseover', moveNoButton);

// Mobile - touchstart (before tap)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Prevent clicking the No button
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
});
