let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess;
let attempts = 0;

// Prompt user for a number between 1 and 10, or type 999 to exit.

// Create while loop that continues for as long as the user guesses are incorrect.
// Loop should count the number of guesses.
// Loop should exit if user enters 999 and not display "Too high!"
// If the guess is too low, the user should be promped "Too low!" and be able to guess again.
// If the guess is too high, the user should be promped 'Too high!" and be able to guess again.
// If anything else is entered, the user should be prompted that their input is invalid and 
// to guess again.

// If the guess is correct, the user should be alerted of their win and 
// be told the number of guesses they made.
while (userGuess !== randomNumber) {
    userGuess = Number(prompt("Plese guess a number between 1 and 10, or if you want to not be traped type 999 to exit the game."));
    attempts++;

    if (userGuess === 999) {
        alert("now i sad . . why you leave me :(");
        break;
    } else if (userGuess < randomNumber) {
        alert("Too low! Try again.");
    } else if (userGuess > randomNumber) {
        alert("Too high! Try again.");
    } else if (userGuess === randomNumber) {
        alert("yippie you did it in " + attempts + " attempts, now leave. . .");
        break;
    } else {
        alert("you input makes no sense, please enter a NUMBER between 1 and 10.");
    }
}