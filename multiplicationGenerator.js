let num1 = Math.floor(Math.random() * 12);
let num2 = Math.floor(Math.random() * 12);
let correctAnswer = num1 * num2;

document.getElementById("num1El").textContent = num1;
document.getElementById("num2El").textContent = num2;

function one() {
    console.log("1");
}

function two() {
    console.log("2");
}

function three() {
    console.log("3");
}

function four() {
    console.log("4");
}

function five() {
    console.log("5");
}

function six() {
    console.log("6");
}

function seven() {
    console.log("7");
}

function eight() {
    console.log("8");
}

function nine() {
    console.log("9");
}

function zero() {
    console.log("0");
}

function checkAnswer() {
    let userGuess = document.getElementById("answerInput").value;
    
    if (parseInt(userGuess) === correctAnswer) {
        alert("You got it right! Great job!");
        location.reload();
    } else {
        alert("That's not correct. Try again!");
    }
    if (userGuess === "") {
        alert("Please enter an answer before submitting.");
    }
}