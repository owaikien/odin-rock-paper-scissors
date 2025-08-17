let humanScore = 0;
    let computerScore = 0;

function updateScore(){
    const scoreDiv = document.getElementById("score");
    scoreDiv.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

function playRound(humanChoice, computerChoice) {
    const resultsDiv = document.getElementById("results");
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice == "rock" && computerChoice == 'paper'){
            resultsDiv.textContent = "You Lose! Paper beats Rock";
            computerScore = ++computerScore;
    } else if (humanChoice == "rock" && computerChoice == 'scissors'){
            resultsDiv.textContent = "You Win! Rock beats Scissors";
            humanScore = ++humanScore;
    } else if (humanChoice == "paper" && computerChoice == 'scissors'){
            resultsDiv.textContent = "You Lose! Scissors beats Paper";
            computerScore = ++computerScore;
    } else if (humanChoice == "paper" && computerChoice == 'rock'){
            resultsDiv.textContent = "You Win! Paper beats Rock";
            humanScore = ++humanScore;
    } else if (humanChoice == "scissors" && computerChoice == 'paper'){
            resultsDiv.textContent = "You Win! Scissors beats Paper";   
            humanScore = ++humanScore;
    } else if (humanChoice == "scissors" && computerChoice == 'rock'){
            resultsDiv.textContent = "You Lose! Rock beats Scissors";
            computerScore = ++computerScore;
    } else if (humanChoice == computerChoice) {
            resultsDiv.textContent = `It's a tie! Both chose ${humanChoice}`;
            return;
    }

    updatescore();

    if (humanScore === 5 || computerScore === 5) {
        if (humanScore === 5){
            resultsDiv.textContent = "Congrajulations! You've won the game!"
        } else {
            resultsDiv.textContent = "Sorry, you've lost the game!"
        }
    // Disable Buttons
    document.getElementById("rock").disabled = true;
    document.getElementById("paper").disabled = true;
    document.getElementById("scissors").disabled = true;
    }
}


const choice = ['rock', 'paper', 'scissors']
function getComputerChoice(){
    let randomIndex = Math.floor(Math.random() * choice.length)
    return choice[randomIndex];
}

document.getElementById('rock').addEventListener('click', function(){
    playRound('rock', getComputerChoice());
});

document.getElementById('paper').addEventListener('click', function(){
    playRound('paper', getComputerChoice());
});

document.getElementById('scissors').addEventListener('click', function(){
    playRound('scissors', getComputerChoice());
});

// Initialize score display on page load
document.addEventListener('DOMContentLoaded', updateScore);