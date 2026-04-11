// Declare Variables
let attempt = 0;
let randomNum = Math.floor(Math.random() * 100 + 1);

const guess = document.getElementById("guess");
const submit = document.getElementById("submit");
const hint = document.getElementById("hint");
const attemptsText = document.getElementById("attempt");

// Add Event Listener to the submit button
submit.addEventListener("click", checkGuess);

function checkGuess() {
    const userValue = Number(guess.value);
    attempt ++;

    // Conditionals
    if (userValue === randomNum) { 
            hint.textContent = "Congratulations! You've guessed it!";
}
    else if (userValue < randomNum) {
        hint.textContent = "Too low! Try again.";
}
    else {
    hint.textContent = "Too high! Try again.";
}
    attemptsText.textContent = "Attempts: " + attempt;
}