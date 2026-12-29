let humanScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const buttonDiv = document.createElement("div");
const result = document.createElement("div");
const score = document.createElement("div");

choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.id = choice;
    buttonDiv.style.textAlign = "center";
    buttonDiv.style.marginTop = "40px";
    btn.style.fontSize = "24px";
    btn.style.padding = "16px 32px";
    btn.style.margin = "8px";
    btn.style.cursor = "pointer";
    btn.addEventListener("click", () => {
        console.log(`You chose ${choice}`);
    });
    buttonDiv.appendChild(btn);
});

result.id = "result";
score.id = "score";
score.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;

document.body.appendChild(buttonDiv, result, score);

function getHumanChoice() {
    const humanChoice = prompt("Choose rock, paper, or scissors:").toLowerCase();
    if (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !== "scissors") {
        alert("Invalid choice. Please choose rock, paper, or scissors.");
        return getHumanChoice();
    }
    return humanChoice;
}

function playRound(humanChoice, computerChoice) {
    // Implementation for playing one round
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore > computerScore) {
        console.log(`You won the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`You lost the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else {
        console.log(`The game is a tie! Final score: You ${humanScore} - Computer ${computerScore}`);
    }   
}

playGame();