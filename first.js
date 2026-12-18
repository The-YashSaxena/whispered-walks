// Function to toggle the visibility of the welcome message
function toggleWelcomeMessage() {
    const messageElement = document.getElementById("welcomeMessage");
    if (messageElement.style.display === "none") {
        messageElement.style.display = "block";
    } else {
        messageElement.style.display = "none";
    }
}

// Function to change the background color of the page
function changeBackgroundColor() {
    const colors = ["#f0f8ff", "#ffe4e1", "#e6e6fa", "#fffacd", "#add8e6"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}

// Event listeners for buttons
document.getElementById("welcomeButton").addEventListener("click", toggleWelcomeMessage);
document.getElementById("colorButton").addEventListener("click", changeBackgroundColor);

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
