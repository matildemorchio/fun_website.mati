

let currentPage = "welcome";
let secretClicks = 0;

let bestScore = Number(
  localStorage.getItem("matiBestScore") || 0
);




function showPage(pageName) {

  document.querySelectorAll(".screen-page")
    .forEach(page => {
      page.classList.remove("active");
    });

  const selectedPage = document.getElementById(pageName);

  if (!selectedPage) return;

  selectedPage.classList.add("active");

  currentPage = pageName;

}


/* -------------------------------
   WELCOME SCREEN
-------------------------------- */


  


function draw() {
  background(0);

 

    
  
}

document.getElementById("start-button")
  .addEventListener("click", function() {

    showPage("menu");

  });


/* -------------------------------
   MENU NAVIGATION
-------------------------------- */

document.querySelectorAll(".menu-card")
  .forEach(button => {

    button.addEventListener("click", function() {

      const destination = this.dataset.page;

      showPage(destination);

      if (destination === "game") {
        prepareGame();
      }

    });

  });




document.querySelectorAll(".back-button")
  .forEach(button => {

    button.addEventListener("click", function() {

      showPage(this.dataset.page || "menu");

    });

  });



document.getElementById("a-button")
  .addEventListener("click", function() {

    if (currentPage === "welcome") {
      showPage("menu");
    }

    else if (currentPage === "menu") {
      showPage("about");
    }

    else if (currentPage === "game") {
      if (!playing) startGame();
    }

    else {
      showPage("menu");
    }

  });



document.getElementById("b-button")
  .addEventListener("click", function() {

    if (currentPage === "welcome") return;

    if (currentPage === "menu") {
      showPage("welcome");
    }

    else {
      showPage("menu");
    }

  });



document.getElementById("console-start")
  .addEventListener("click", function() {

    if (currentPage === "welcome") {
      showPage("menu");
    }

    else if (currentPage === "game") {
      if (!playing) startGame();
    }

    else {
      showPage("menu");
    }

  });


document.getElementById("select-button")
  .addEventListener("click", function() {

    if (currentPage === "menu") {
      showPage("secret");
    }

    else {
      showPage("menu");
    }

  });




document.querySelector(".welcome-logo")
  .addEventListener("click", function() {

    secretClicks++;

    if (secretClicks >= 5) {

      secretClicks = 0;

      showPage("secret");

    }

  });



let score = 0;
let timeLeft = 30;

let circleX = 180;
let circleY = 100;
let circleSize = 55;

let playing = false;
let gameEndTime = 0;

let targetCanvas;




function setup() {

  targetCanvas = createCanvas(360, 200);

  targetCanvas.parent("game-container");

  textAlign(CENTER, CENTER);

  circleX = width / 2;
  circleY = height / 2;

}



function draw() {

  background("#39f9a6");

  drawDecorations();

  if (playing) {

    updateTimer();

    drawTarget();

  }

  else {

    drawIdleScreen();

  }

}


/* -------------------------------
   DECORATIVE STARS
-------------------------------- */

function drawDecorations() {

  noStroke();

  fill("#e8c66e");

  textSize(16);

  text("✦", 25, 25);
  text("✧", 330, 35);
  text("✦", 320, 180);
  text("✧", 40, 175);

}


/* -------------------------------
   IDLE SCREEN
-------------------------------- */

function drawIdleScreen() {

  fill("#9271a8");

  textSize(14);

  text("READY WHEN YOU ARE ♡", width / 2, height / 2);

}


/* -------------------------------
   DRAW TARGET
-------------------------------- */

function drawTarget() {

  let pulse = sin(frameCount * 0.08) * 4;

  // Outer circle

  fill("#f3b4d0");

  stroke("#a56c9d");

  strokeWeight(3);

  circle(
    circleX,
    circleY,
    circleSize + pulse
  );

  // Inner highlight

  noStroke();

  fill("#fff0f5");

  circle(
    circleX - 8,
    circleY - 8,
    10
  );

}




function prepareGame() {

  playing = false;

  score = 0;

  timeLeft = 30;

  document.getElementById("score").textContent = 0;

  document.getElementById("timer").textContent = 30;

  document.getElementById("best-score").textContent =
    bestScore;

  document.getElementById("game-message").style.display =
    "flex";

}


/* -------------------------------
   GAME START BUTTON
-------------------------------- */

document.getElementById("game-start-button")
  .addEventListener("click", startGame);


/* -------------------------------
   START GAME
-------------------------------- */

function startGame() {

  if (currentPage !== "game") {
    showPage("game");
  }

  score = 0;

  timeLeft = 30;

  circleSize = 55;

  gameEndTime = millis() + 30000;

  playing = true;

  moveCircle();

  document.getElementById("game-message").style.display =
    "none";

  document.getElementById("score").textContent = score;

  document.getElementById("timer").textContent = timeLeft;

}


/* -------------------------------
   RANDOM CIRCLE POSITION
-------------------------------- */

function moveCircle() {

  let margin = circleSize;

  circleX = random(
    margin,
    width - margin
  );

  circleY = random(
    margin,
    height - margin
  );

}




function mousePressed() {

  if (!playing || currentPage !== "game") {
    return;
  }

  // Ignore clicks outside the canvas

  if (
    mouseX < 0 ||
    mouseX > width ||
    mouseY < 0 ||
    mouseY > height
  ) {
    return;
  }

  let distance = dist(
    mouseX,
    mouseY,
    circleX,
    circleY
  );

  if (distance < circleSize / 2 + 8) {

    score++;

    document.getElementById("score").textContent =
      score;

    moveCircle();

    circleSize = random(42, 62);

  }

}




function updateTimer() {

  let remaining = gameEndTime - millis();

  timeLeft = Math.max(
    0,
    Math.ceil(remaining / 1000)
  );

  document.getElementById("timer").textContent =
    timeLeft;

  if (remaining <= 0) {

    finishGame();

  }

}


/* -------------------------------
   FINISH GAME
-------------------------------- */

function finishGame() {

  if (!playing) return;

  playing = false;

  // Save high score

  if (score > bestScore) {

    bestScore = score;

    localStorage.setItem(
      "matiBestScore",
      bestScore
    );

  }

  // Update results

  document.getElementById("final-score")
    .textContent = score;

  document.getElementById("final-best")
    .textContent = bestScore;

  // Personalised messages

  let message;

  if (score < 10) {

    message = "Every little adventure starts somewhere! ♡";

  }

  else if (score < 20) {

    message = "Not bad at all! You're getting there! ✨";

  }

  else if (score < 30) {

    message = "Look at you go! Amazing clicking skills! 💗";

  }

  else {

    message = "SUPERSTAR! You absolutely smashed it! 🌟";

  }

  document.getElementById("result-message")
    .textContent = message;

  showPage("results");

}


/* -------------------------------
   PLAY AGAIN
-------------------------------- */

document.getElementById("again-button")
  .addEventListener("click", function() {

    showPage("game");

    prepareGame();

    startGame();

  });


/* -------------------------------
   KEYBOARD CONTROLS
-------------------------------- */

function keyPressed() {

  if (keyCode === ENTER || key === " ") {

    if (currentPage === "welcome") {

      showPage("menu");

    }

    else if (currentPage === "menu") {

      showPage("about");

    }

    else if (currentPage === "game" && !playing) {

      startGame();

    }

    return false;

  }

  if (keyCode === ESCAPE) {

    showPage("menu");

  }

}

