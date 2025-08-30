const canvas = document.getElementById("rpsCanvas");
const ctx = canvas.getContext("2d");

const choices = ["rock", "paper", "scissors"];
const images = {};

// Preload images
["rock", "paper", "scissors"].forEach(name => {
    const img = new Image();
    img.src = `/images/${name}.png`; // put your PNGs in /public/images
    images[name] = img;
});

// Draw choice on canvas
function drawChoice(choice) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(images[choice], 60, 60, 180, 180);
}

function computerShuffle(callback) {
    let frames = 20;
    let index = 0;
    const interval = setInterval(() => {
        drawChoice(choices[index % 3]);
        index++;
        if (--frames <= 0) {
            clearInterval(interval);
            const finalChoice = choices[Math.floor(Math.random() * 3)];
            drawChoice(finalChoice);
            callback(finalChoice);
        }
    }, 100);
}

function play(userChoice) {
    document.getElementById("result").textContent = "Computer is choosing...";
    computerShuffle((computerChoice) => {
        let result = "";
        if (userChoice === computerChoice) {
            result = "🤝 It's a Draw!";
        } else if (
            (userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")
        ) {
            result = `🎉 You Win! ${userChoice} beats ${computerChoice}`;
        } else {
            result = `❌ You Lose! ${computerChoice} beats ${userChoice}`;
        }
        document.getElementById("result").textContent = result;
    });
}
