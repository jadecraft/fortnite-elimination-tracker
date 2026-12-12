const scoreDisplay = document.getElementById("score");
const rankDisplay = document.getElementById("rank");
const addButton = document.getElementById("addButton");
const resetButton = document.getElementById("resetButton");
const removeButton = document.getElementById("removeButton");
const progressBar = document.getElementById("progress-bar");

let eliminations = 0;

addButton.addEventListener("click", function () {
  eliminations = eliminations + 1;
  updateDisplay();
});

resetButton.addEventListener("click", function () {
  eliminations = 0;
  updateDisplay();
});

removeButton.addEventListener("click", function () {
  eliminations = eliminations - 1;

  if (eliminations <= 0) {
    eliminations = 0;
  }
  updateDisplay();
});

function updateRank() {
  if (eliminations === 0) {
    rankDisplay.textContent = "Unranked";
    rankDisplay.className = "unranked";
  } else if (eliminations <= 4) {
    rankDisplay.textContent = "Beginner";
    rankDisplay.className = "beginner";
  } else if (eliminations > 4 && eliminations < 10) {
    rankDisplay.textContent = "Intermediate";
    rankDisplay.className = "intermediate";
  } else {
    rankDisplay.textContent = "Expert";
    rankDisplay.className = "expert";
  }
}

function updateProgress() {
  let percentage = (eliminations / 10) * 100;
  percentage = Math.min(percentage, 100);
  let results = percentage + "%";

  progressBar.style.width = results;
}

function updateDisplay() {
  scoreDisplay.textContent = eliminations;
  updateRank();
  updateProgress();
}

updateDisplay();
