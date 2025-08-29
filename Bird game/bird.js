// ====== Board setup ======
let board;
let boardWidth = 350;
let boardHeight = 540;
let context;

// ====== Bird setup ======
let birdWidth = 44;
let birdHeight = 34;
let birdX = boardWidth / 8;
let birdY = boardHeight / 2;
let birdImg;
let bird = {
    x: birdX,
    y: birdY,
    width: birdWidth,
    height: birdHeight
};

// ====== Physics ======
let velocityY = 0;
let gravity = 0.4;
let jumpPower = -7;

// ====== Pipes ======
let pipeArray = [];
let pipeWidth = 64;
let pipeHeight = 512;
let pipeGap = 150;
let pipeSpeed = 2;
let topPipeImg;
let bottomPipeImg;

// ====== Score ======
let score = 0;
let gameOver = false;

window.onload = function () {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");

    // Load bird image
    birdImg = new Image();
    birdImg.src = "image/bird1.png";

    // Load pipe images
    topPipeImg = new Image();
    topPipeImg.src = "image/pipe3.png";
    bottomPipeImg = new Image();
    bottomPipeImg.src = "image/pipe2.png";

    // Start game
    placePipes();
    requestAnimationFrame(update);
    setInterval(placePipes, 1500);
    document.addEventListener("keydown", moveBird);
};

function update() {
    if (gameOver) return;

    requestAnimationFrame(update);
    context.clearRect(0, 0, board.width, board.height);

    // Bird physics
    velocityY += gravity;
    bird.y += velocityY;

    if (bird.y + bird.height > board.height) {
        bird.y = board.height - bird.height;
        velocityY = 0;
    }
    if (bird.y < 0) bird.y = 0;

    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    // Pipes
    for (let i = 0; i < pipeArray.length; i++) {
        let pipe = pipeArray[i];
        pipe.x -= pipeSpeed;
        context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);

        // Score (only count on top pipes)
        if (!pipe.passed && pipe.img === topPipeImg && pipe.x + pipe.width < bird.x) {
            score++;
            pipe.passed = true;
        }

        // Collision detection
        if (isColliding(bird, pipe)) {
            gameOver = true;
            alert("Game Over! Final Score: " + score);
            document.location.reload();
        }
    }

    // Remove off-screen pipes
    pipeArray = pipeArray.filter(pipe => pipe.x + pipe.width > 0);

    // Score display
    context.fillStyle = "white";
    context.font = "20px Arial";
    context.fillText("Score: " + score, 10, 25);
}

function placePipes() {
    let randomPipeY = -pipeHeight / 4 - Math.random() * (pipeHeight / 2);

    let topPipe = {
        img: topPipeImg,
        x: boardWidth,
        y: randomPipeY,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    };

    let bottomPipe = {
        img: bottomPipeImg,
        x: boardWidth,
        y: randomPipeY + pipeHeight + pipeGap,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    };

    pipeArray.push(topPipe);
    pipeArray.push(bottomPipe);
}

function moveBird(e) {
    if (e.code === "Space" || e.code === "ArrowUp") {
        velocityY = jumpPower;
    }
}

function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}
