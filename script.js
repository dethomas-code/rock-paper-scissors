let humanScore = 0;
let computerScore = 0;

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