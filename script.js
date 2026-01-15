const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const successContainer = document.getElementById('success-container');
const buttonsContainer = document.querySelector('.buttons');
const message = document.querySelector('.message');
const mainGif = document.querySelector('.gif-container');

// Confetti configuration
const jsConfetti = window.confetti;

// Function to move the 'No' button
function moveButton() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate available space within the container
    // We want to keep the button inside the container if possible, 
    // but if it's too cramped, we might need to let it go anywhere in the window.
    // Let's try window first for more freedom/chaos.

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Random position
    const newX = Math.random() * (windowWidth - btnRect.width);
    const newY = Math.random() * (windowHeight - btnRect.height);

    // Apply new position
    // We use fixed positioning to break out of the flow and move freely
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    // Ensure it doesn't overlap with the cursor immediately (simple random might be enough)
}

// Event listeners for the 'No' button
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent clicking on touch devices
    moveButton();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});

// Event listener for the 'Yes' button
yesBtn.addEventListener('click', () => {
    // Trigger confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9ff3']
    });

    // Fire more confetti after a short delay
    setTimeout(() => {
        confetti({
            particleCount: 100,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 100,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });
    }, 250);

    // Update UI
    buttonsContainer.style.display = 'none';
    message.textContent = "Kuzuların kuzusuuuuu ❤️";
    mainGif.style.display = 'none'; // Hide the initial gif
    successContainer.classList.remove('hidden');
});
