let play = ["Rock", "Paper", "Scissors"];

let computerChoice = Math.floor(Math.random() * 3);
let playerChoice = Math.floor(Math.random() * 3);

let resultMessage = "Player chose " + play[playerChoice] + " vs Computer chose " + play[computerChoice] + ": ";
if (playerChoice === computerChoice) {
    resultMessage += "It's a tie!";
}else if (playerChoice > computerChoice) {
    if (computerChoice == 0 && playerChoice == 2) {
        resultMessage += "Computer Wins!";
    } else {
        resultMessage += "Player Wins!";
    }
} else {
    if (computerChoice == 2 && playerChoice == 0) {
        resultMessage += "Player Wins!";
    } else {
        resultMessage += "Computer Wins!";
    }
}

console.log(resultMessage);