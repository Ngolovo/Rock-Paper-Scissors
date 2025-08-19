// Keep track of scores
let score1 = 0;
let score2 = 0;

const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');
const btn3 = document.querySelector('.btn3');



function play(choice1) {
    // Get Player 2's choice (random for now, simulating a second player)
    const choices = ['rock', 'paper', 'scissors'];
    const choice2 = choices[Math.floor(Math.random() * 3)];

    // Determine the winner
    let result = '';
    if (choice1 === choice2) {
        result = "It's a tie!";
    } else if (
        (choice1 === 'rock' && choice2 === 'scissors') ||
        (choice1 === 'paper' && choice2 === 'rock') ||
        (choice1 === 'scissors' && choice2 === 'paper')
    ) {
        result = "Player 1 wins!";
        score1++;
    } else {
        result = "Player 2 wins!";
        score2++;
    }

    // Update the result and scores on the page
    document.getElementById('result').textContent = result;
    document.getElementById('score1').textContent = score1;
    document.getElementById('score2').textContent = score2;
}

    btn1.addEventListener('click', () => play('rock'));
    btn2.addEventListener('click', () => play('paper'));
    btn3.addEventListener('click', () => play('scissors'));

// Function to reset the game
function resetGame() {
    score1 = 0;
    score2 = 0;
    document.getElementById('result').textContent = "Choose your moves!";
    document.getElementById('score1').textContent = score1;
    document.getElementById('score2').textContent = score2;
}