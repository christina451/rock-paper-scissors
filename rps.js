"use strict";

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

// const getHumanChoice = function() {
//     const hChoice = prompt("rock, paper, or scissors?");
//     return hChoice;
// }

const playGame = function() {
    let humanScore = 0;
    let computerScore = 0;
    let hChoice;

    const btn = document.querySelectorAll("button");
    btn.forEach(button => {
        button.addEventListener('click', (e) => {
            const choice = e.target.className;
            switch(choice) {
                case 'btn-1':
                    hChoice = 'rock';
                    break;
                case 'btn-2':
                    hChoice = 'paper';
                    break;
                case 'btn-3':
                    hChoice = 'scissors';
                    break;
            }
            playRound(getComputerChoice(),hChoice);
        })
    })

    const display = document.querySelector("#display");
    const score = document.querySelector('#score');

    const playRound = function(cChoice,hChoice) {
        if(cChoice === 'rock') {
            if(hChoice === 'paper') {
                display.textContent = 'You win! Paper beats Rock';
                humanScore++;
            }
            else if(hChoice === 'scissors') {
                display.textContent = 'You lose! Scissors get crushed by Rock';
                computerScore++;
            }
            else {
                display.textContent = 'No winner. Rock ties rock';
            }
        }

        else if(cChoice === 'paper') {
            if(hChoice === 'scissors') {
                display.textContent = 'You win! Scissors beat Paper';
                humanScore++;
            }
            else if(hChoice === 'rock') {
                display.textContent = 'You lose! Rock gets covered by Paper';
                computerScore++;
            }
            else {
                display.textContent = 'No winner. Paper ties paper';
            }
        }
        else {
            if(hChoice === 'rock') {
                display.textContent = 'You win! Rock beats Scissors';
                humanScore++;
            }
            else if(hChoice === 'paper') {
                display.textContent = 'You lose! Paper gets cut by Scissors';
                computerScore++;
            }
            else {
                display.textContent = 'No winner. Scissors ties scissors';
            }
        }
        if(humanScore === 5) {
            score.textContent = '';
            display.textContent = `You win! Score: ${humanScore}-${computerScore}`;
            humanScore = 0;
            computerScore = 0;

        }
        else if(computerScore === 5) {
            score.textContent = '';
            display.textContent = `You lose:( Score: ${humanScore}-${computerScore}`;
            humanScore = 0;
            computerScore = 0;
        }
        else {
            score.textContent = `${humanScore}-${computerScore}`;
        }
        
    }


}

playGame();

