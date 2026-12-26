const colors = ["red", "blue", "green", "yellow"];

const colorName = document.getElementById("color-name");
const message = document.getElementById("message");
const scoreText = document.getElementById("score");
const colorButtons = document.querySelectorAll(".color-btn");
const newRoundButton = document.getElementById("new-round");

let correctColor = "";
let score = 0;

function startRound() {
  const randomIndex = Math.floor(Math.random() * colors.length);
  correctColor = colors[randomIndex];

  colorName.textContent = correctColor.toUpperCase();
  message.textContent = "Pick the matching color!";
  message.style.color = "#334155";
}

function checkAnswer(chosenColor) {
  if (chosenColor === correctColor) {
    score++;
    message.textContent = "Correct! Great job! 🎉";
    message.style.color = "green";
  } else {
    message.textContent = "Not quite. Try a new round!";
    message.style.color = "crimson";
  }

  scoreText.textContent = score;
}

colorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    checkAnswer(button.dataset.color);
  });
});

newRoundButton.addEventListener("click", startRound);

startRound();
