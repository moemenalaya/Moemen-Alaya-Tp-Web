// Récupération des boutons
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const reset = document.getElementById("reset");

// Récupération des résultats
const result = document.getElementById("result");
const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

// Scores
let scorePlayer = 0;
let scoreComputer = 0;

// Fonction du jeu
function playGame(choice) {

    const choices = ["Pierre", "Feuille", "Ciseaux"];

    const computer = choices[Math.floor(Math.random() * 3)];

    playerChoice.textContent = "Votre choix : " + choice;
    computerChoice.textContent = "Choix ordinateur : " + computer;

    if (choice === computer) {
        result.textContent = "Égalité !";
    }

    else if (
        (choice === "Pierre" && computer === "Ciseaux") ||
        (choice === "Feuille" && computer === "Pierre") ||
        (choice === "Ciseaux" && computer === "Feuille")
    ) {
        result.textContent = "Vous avez gagné !";
        scorePlayer++;
    }

    else {
        result.textContent = "Vous avez perdu !";
        scoreComputer++;
    }

    playerScore.textContent = scorePlayer;
    computerScore.textContent = scoreComputer;
}

// Événements des boutons
rock.addEventListener("click", function() {
    playGame("Pierre");
});

paper.addEventListener("click", function() {
    playGame("Feuille");
});

scissors.addEventListener("click", function() {
    playGame("Ciseaux");
});

// Réinitialiser le jeu
reset.addEventListener("click", function() {
    scorePlayer = 0;
    scoreComputer = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    result.textContent = "Résultat :";
    playerChoice.textContent = "Votre choix : -";
    computerChoice.textContent = "Choix ordinateur : -";
});
