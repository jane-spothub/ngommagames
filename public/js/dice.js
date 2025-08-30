const canvas = document.getElementById("diceCanvas");
const ctx = canvas.getContext("2d");

function drawDie(x, y, value) {
    // Draw square
    ctx.fillStyle = "white";
    ctx.fillRect(x, y, 80, 80);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 80, 80);

    // Draw dots
    ctx.fillStyle = "black";

    const positions = {
        1: [[40, 40]],
        2: [[20, 20], [60, 60]],
        3: [[20, 20], [40, 40], [60, 60]],
        4: [[20, 20], [60, 20], [20, 60], [60, 60]],
        5: [[20, 20], [60, 20], [40, 40], [20, 60], [60, 60]],
        6: [[20, 20], [60, 20], [20, 40], [60, 40], [20, 60], [60, 60]]
    };

    positions[value].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 6, 0, Math.PI * 2);
        ctx.fill();
    });
}


function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

function animateDice(callback) {
    let frames = 15;
    let interval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < 4; i++) {
            drawDie(20 + i * 90, 50, rollDice());
        }
        if (--frames <= 0) {
            clearInterval(interval);
            callback();
        }
    }, 100);
}

function play(choice) {
    animateDice(() => {
        let dice = [rollDice(), rollDice(), rollDice(), rollDice()];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dice.forEach((d, i) => drawDie(20 + i * 90, 50, d));

        let sum = dice.reduce((a, b) => a + b, 0);
        let resultEl = document.getElementById("result");
        let outcome = (sum <= 12) ? "under" : "over";

        if (choice === outcome) {
            resultEl.textContent = `🎉 You Win! Sum = ${sum} (${outcome.toUpperCase()})`;
            resultEl.style.color = "lime";
        } else {
            resultEl.textContent = `❌ You Lose! Sum = ${sum} (${outcome.toUpperCase()})`;
            resultEl.style.color = "red";
        }
    });
}
