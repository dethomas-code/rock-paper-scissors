let humanScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const buttonDiv = document.createElement("div");
const result = document.createElement("div");
const score = document.createElement("div");

buttonDiv.style.textAlign = "center";
buttonDiv.style.marginTop = "40px";

result.style.fontSize = "28px";
result.style.textAlign = "center";
result.style.marginTop = "24px";

score.style.fontSize = "24px";
score.style.textAlign = "center";
score.style.marginTop = "16px";

choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.id = choice;
    btn.style.fontSize = "24px";
    btn.style.padding = "16px 32px";
    btn.style.margin = "8px";
    btn.style.cursor = "pointer";
    btn.addEventListener("click", () => {
        playRound(choice, getComputerChoice());
    });
    buttonDiv.appendChild(btn);
});

result.id = "result";
score.id = "score";
score.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;

document.body.appendChild(buttonDiv);
document.body.appendChild(result);
document.body.appendChild(score);

function getComputerChoice() {
    const random = Math.floor(Math.random() * 3);
    let computerChoice;

    if (random === 0) {
        computerChoice = "rock";
    }   else if (random === 1) {
         computerChoice = "paper";
    }   else {
       computerChoice = "scissors";
    }

    return computerChoice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        result.textContent = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        result.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    } else {
        result.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    score.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;

    if (humanScore === 5 || computerScore === 5) {
        playGame();
    }
}

function playGame() {

    if (humanScore > computerScore) {
        result.textContent = `You won the game! Final score: You ${humanScore} - Computer ${computerScore}`;
    } else {
        result.textContent = `You lost the game! Final score: You ${humanScore} - Computer ${computerScore}`;
    }

    document.querySelectorAll("button").forEach(button => {
        button.disabled = true;
    });
}