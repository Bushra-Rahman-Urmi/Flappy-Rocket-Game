let rocket = document.getElementById("rocket");
let gameArea = document.getElementById("gameArea");

let y = 200;
let velocity = 0;
let gravity = 2;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;

let started = false;
let gameOver = false;

document.getElementById("highScore").innerText = highScore;


function startGame() {
  document.getElementById("startScreen").style.display = "none";
  started = true;
}


document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    if (!started) startGame();
    if (!gameOver) velocity = -10;
  }
});


function createPipe() {

  if (!started || gameOver) return;

  let gap = 150;
  let topHeight = Math.random() * 200 + 50;

  let top = document.createElement("div");
  let bottom = document.createElement("div");

  top.classList.add("pipe");
  bottom.classList.add("pipe");

  top.style.height = topHeight + "px";
  bottom.style.height = (500 - topHeight - gap) + "px";

  top.style.left = "400px";
  bottom.style.left = "400px";

  top.style.top = "0px";
  bottom.style.bottom = "0px";

  gameArea.appendChild(top);
  gameArea.appendChild(bottom);

  let move = setInterval(() => {

    let x = parseInt(top.style.left);

    if (x < -60) {
      top.remove();
      bottom.remove();
      clearInterval(move);
    }

    top.style.left = x - 3 + "px";
    bottom.style.left = x - 3 + "px";

    if (
      x < 100 &&
      x > 20 &&
      (y < topHeight || y > topHeight + gap)
    ) {
      endGame();
    }

  }, 20);
}


function loop() {

  if (!started || gameOver) return;

  velocity += gravity;
  y += velocity;

  rocket.style.top = y + "px";

  if (y > 460 || y < 0) endGame();

  score += 1;
  document.getElementById("score").innerText = score;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    document.getElementById("highScore").innerText = highScore;
  }
}


function endGame() {
  gameOver = true;

  document.getElementById("gameOver").style.display = "block";
  document.getElementById("restartBtn").style.display = "inline-block";

  document.getElementById("finalScore").innerText =
    "Score: " + score;
}


function restartGame() {
  location.reload();
}


setInterval(loop, 30);
setInterval(createPipe, 2000);