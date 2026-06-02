let humanScore = 0;
let computerScore = 0;

const getComputerChoice = () => {
	let num = Math.floor(Math.random() * 3);
	switch (num) {
		case 0:
			return 'rock';
			break;
		case 1:
			return 'paper';
			break;
		case 2:
			return 'scissors';
			break;

		default:
			break;
	}
};

const getHumanChoice = () => {
	let choice = prompt('Rock, paper, or scissors?');
	let cleaned = choice.trim().toLowerCase();
	return cleaned;
};

const playRound = (humanChoice, computerChoice) => {
	if (humanChoice === computerChoice) {
		console.log('Tie!');
		console.log(`You: ${humanScore}. CPU: ${computerScore}`);
		return;
	}
	if (humanChoice === 'rock') {
		if (computerChoice === 'paper') {
			computerScore++;
			console.log('You lost!');
		} else if (computerChoice === 'scissors') {
			humanScore++;
			console.log('You won!');
		}
	} else if (humanChoice === 'paper') {
		if (computerChoice === 'scissors') {
			computerScore++;
			console.log('You lost!');
		} else if (computerChoice === 'rock') {
			humanScore++;
			console.log('You won!');
		}
	} else if (humanChoice === 'scissors') {
		if (computerChoice === 'rock') {
			computerScore++;
			console.log('You lost!');
		} else if (computerChoice === 'paper') {
			humanScore++;
			console.log('You won!');
		}
	}
	console.log(`You: ${humanScore}. CPU: ${computerScore}`);
};

const playGame = () => {
	console.log("Let's Play!");
	while (humanScore < 3 || computerScore < 3) {
		const humanSelection = getHumanChoice();
		const computerSelection = getComputerChoice();
		console.log(humanScore);
		playRound(humanSelection, computerSelection);
		if (humanScore === 3) {
			console.log('You win the game!');
			console.log('Game over.');
			break;
		} else if (computerScore === 3) {
			console.log('You lost the game!');
			console.log('Game over.');
			break;
		}
	}
};

playGame();
