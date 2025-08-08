const getComputerChoice = function() {
    const randNum = Math.trunc((Math.random() * 10) % 3);
    let cChoice;
    switch(randNum) {
        case 0: 
            cChoice = "rock";
            break;
        case 1:
            cChoice = "paper";
            break;
        case 2:
            cChoice = "scissors";
            break;
    }
    return cChoice;
}

const getHumanChoice = function() {
    const hChoice = prompt("rock,paper,or scissors?");
    return hChoice;
}

const cChoice = getComputerChoice();
const hChoice = getHumanChoice();
let humanScore = 0;
let computerScore = 0;

const playRound = function(cChoice,hChoice) {
    if(cChoice === 'rock') {
        if(hChoice == 'paper') {
            console.log('You win! Paper beats Rock');
            humanScore++;
        }
        else if(hChoice == 'scissors') {
            console.log('You lose! Scissors get crushed by Rock');
            computerScore++;
        }
        else {
            console.log('No winner. Try again');
        }
    }
    else if(cChoice === 'paper') {
        if(hChoice == 'scissors') {
            console.log('You win! Scissors beat Paper');
            humanScore++;
        }
        else if(hChoice == 'rock') {
            console.log('You lose! Rock gets covered by Paper');
            computerScore++;
        }
        else {
            console.log('No winner. Try again');
        }
    }
    else {
        if(hChoice == 'rock') {
            console.log('You win! Rock beats Scissors');
            humanScore++;
        }
        else if(hChoice == 'paper') {
            console.log('You lose! Paper gets cut by Scissors');
            computerScore++;
        }
        else {
            console.log('No winner. Try again');
        }
    }
}
playRound(cChoice,hChoice);