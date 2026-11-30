
// ========================================
// MATI'S PLAYROOM
// ========================================

let currentPage = "welcome";
let secretClicks = 0;

let bestScore = Number(
  localStorage.getItem("matiBestScore") || 0
);


// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(pageName) {

  document.querySelectorAll(".screen-page")
    .forEach(page => {
      page.classList.remove("active");
    });

  const selectedPage = document.getElementById(pageName);

  if (!selectedPage) return;

  selectedPage.classList.add("active");

  if (pageName !== "game") {
    playing = false;
  }

  currentPage = pageName;
}


// WELCOME SCREEN

document.getElementById("start-button")
  .addEventListener("click", function() {

    showPage("menu");

  });


// MENU NAVIGATION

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


// BACK BUTTONS

document.querySelectorAll(".back-button")
  .forEach(button => {

    button.addEventListener("click", function() {

      showPage(this.dataset.page || "menu");

    });

  });


// CONSOLE A BUTTON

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


// CONSOLE B BUTTON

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


// CONSOLE START BUTTON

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


// CONSOLE SELECT BUTTON

document.getElementById("select-button")
  .addEventListener("click", function() {

    if (currentPage === "menu") {
      showPage("secret");
    }

    else {
      showPage("menu");
    }

  });


// SECRET PAGE

document.querySelector(".welcome-logo")
  .addEventListener("click", function() {

    secretClicks++;

    if (secretClicks >= 5) {

      secretClicks = 0;

      showPage("secret");

    }

  });


// ========================================
// MINI GAME
// ========================================

let score = 0;
let timeLeft = 30;

let circleX = 180;
let circleY = 100;
let circleSize = 55;

let playing = false;
let gameEndTime = 0;

let targetCanvas;


// GAME CANVAS

function setup() {

  targetCanvas = createCanvas(360, 200);

  targetCanvas.parent("game-container");

  textAlign(CENTER, CENTER);

  circleX = width / 2;
  circleY = height / 2;

}


// GAME ANIMATION

function draw() {

  background("#39f9a6");

  drawDecorations();

  if (playing) {

    updateTimer();

    if (playing) {
      drawTarget();
    }

  }

  else {

    drawIdleScreen();

  }

}


// DECORATIVE STARS

function drawDecorations() {

  noStroke();

  fill("#e8c66e");

  textSize(16);

  text("✦", 25, 25);
  text("✧", 330, 35);
  text("✦", 320, 180);
  text("✧", 40, 175);

}


// IDLE SCREEN

function drawIdleScreen() {

  fill("#9271a8");

  textSize(14);

  text(
    "READY WHEN YOU ARE ♡",
    width / 2,
    height / 2
  );

}


// DRAW TARGET

function drawTarget() {

  let pulse = sin(frameCount * 0.08) * 4;

  fill("#f3b4d0");

  stroke("#a56c9d");

  strokeWeight(3);

  circle(
    circleX,
    circleY,
    circleSize + pulse
  );

  noStroke();

  fill("#fff0f5");

  circle(
    circleX - 8,
    circleY - 8,
    10
  );

}


// PREPARE GAME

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


// GAME START BUTTON

document.getElementById("game-start-button")
  .addEventListener("click", startGame);


// START GAME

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


// RANDOM CIRCLE POSITION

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


// GAME MOUSE INTERACTION

function mousePressed(event) {

  if (!event || event.target !== targetCanvas.elt) {
    return;
  }

  if (!playing || currentPage !== "game") {
    return;
  }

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


// GAME TIMER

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


// FINISH GAME

function finishGame() {

  if (!playing) return;

  playing = false;

  if (score > bestScore) {

    bestScore = score;

    localStorage.setItem(
      "matiBestScore",
      bestScore
    );

  }

  document.getElementById("final-score")
    .textContent = score;

  document.getElementById("final-best")
    .textContent = bestScore;

  let message;

  if (score < 10) {

    message =
      "Every little adventure starts somewhere! ♡";

  }

  else if (score < 20) {

    message =
      "Not bad at all! You're getting there! ✨";

  }

  else if (score < 30) {

    message =
      "Look at you go! Amazing clicking skills! 💗";

  }

  else {

    message =
      "SUPERSTAR! You absolutely smashed it! 🌟";

  }

  document.getElementById("result-message")
    .textContent = message;

  showPage("results");

}


// PLAY AGAIN

document.getElementById("again-button")
  .addEventListener("click", function() {

    showPage("game");

    prepareGame();

    startGame();

  });


// KEYBOARD CONTROLS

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


// ========================================
// INTERACTIVE FLOWER GARDEN
// ========================================

// References:
// https://p5js.org/tutorials/data-structure-garden/
// https://p5js.org/reference/p5/p5/

// Separate p5 instance for the background

new p5(function(p) {

  let flowers = [];


  // CREATE A FLOWER

  function createFlower(x, y) {

    return {

      x: x,

      y: y,

      size: p.random(20, 75),

      lifespan: p.random(255, 300),

      color: p.color(
        p.random(255),
        p.random(255),
        p.random(255)
      )

    };

  }


  // PLANT RANDOM FLOWERS

  function plantRandomFlower() {

    flowers.push(

      createFlower(
        p.random(p.width),
        p.random(p.height)
      )

    );

  }


  // GARDEN CANVAS

  p.setup = function() {

    let garden = p.createCanvas(
      p.windowWidth,
      p.windowHeight
    );

    garden.parent("garden-container");

    // Initial flowers

    for (let i = 0; i < 35; i++) {

      plantRandomFlower();

    }

  };


  // ANIMATE THE GARDEN

  p.draw = function() {

    p.clear();

    // Automatically grow new flowers

    if (
      p.frameCount % 8 === 0 &&
      flowers.length < 70
    ) {

      plantRandomFlower();

    }

    for (let i = flowers.length - 1; i >= 0; i--) {

      let flower = flowers[i];

      p.noStroke();

      p.fill(flower.color);


      // Vertical petals

      p.ellipse(
        flower.x,
        flower.y,
        flower.size / 2,
        flower.size
      );


      // Horizontal petals

      p.ellipse(
        flower.x,
        flower.y,
        flower.size,
        flower.size / 2
      );


      // Yellow flower centre

      p.fill(255, 204, 0);

      p.circle(
        flower.x,
        flower.y,
        flower.size / 2
      );


      // Wilting animation

      flower.size *= 0.995;

      flower.lifespan--;


      // Remove wilted flowers

      if (flower.lifespan <= 0) {

        flowers.splice(i, 1);

      }

    }

  };


  // PLANT FLOWERS WHEN CLICKING

  p.mousePressed = function(event) {

    // Do not interfere with the console

    if (
      !event ||
      event.target.closest(".console, button, a")
    ) {

      return;

    }

    flowers.push(

      createFlower(
        event.clientX,
        event.clientY
      )

    );

  };


  // RESPONSIVE BACKGROUND

  p.windowResized = function() {

    p.resizeCanvas(
      p.windowWidth,
      p.windowHeight
    );

  };

});

// ========================================
// WELCOME SUNRISE ANIMATION
// ========================================

// Reference:
// https://p5js.org/tutorials/conditionals-and-interactivity/

new p5(function(p) {

    let sunHeight = 240;

    let redVal = 35;
    let greenVal = 15;
    let blueVal = 85;

    let sunriseCanvas;


    p.setup = function() {

        sunriseCanvas = p.createCanvas(360, 200);

        sunriseCanvas.parent("welcome-animation");

        p.noStroke();

    };


    p.draw = function() {

        if (currentPage !== "welcome") {
            return;
        }


        // SKY

        p.background(redVal, greenVal, blueVal);


        // SUN GLOW

        p.fill(255, 180, 100, 60);

        p.circle(180, sunHeight, 110);


        // SUN

        p.fill("#ffdf75");

        p.circle(180, sunHeight, 80);


        // FIRST MOUNTAIN

        p.fill("#ac76d5");

        p.triangle(
            -60, 200,
            90, 80,
            240, 200
        );


        // SECOND MOUNTAIN

        p.fill("#8659b5");

        p.triangle(
            130, 200,
            275, 70,
            430, 200
        );


        // FRONT MOUNTAIN

        p.fill("#694891");

        p.triangle(
            -30, 200,
            145, 120,
            310, 200
        );


        // SUNRISE MOVEMENT

        if (sunHeight > 60) {

            sunHeight -= 0.6;

        }


        // SKY COLOUR TRANSITION

        if (sunHeight < 200) {

            if (redVal < 245) {
                redVal += 0.9;
            }

            if (greenVal < 160) {
                greenVal += 0.65;
            }

            if (blueVal < 210) {
                blueVal += 0.55;
            }

        }

    };


    // CLICK TO RESTART THE SUNRISE

    p.mousePressed = function() {

    if (
        p.mouseX >= 0 &&
        p.mouseX < p.width &&
        p.mouseY >= 0 &&
        p.mouseY < p.height
    ) {

        sunHeight = 240;

        redVal = 35;
        greenVal = 15;
        blueVal = 85;

    }

};

});