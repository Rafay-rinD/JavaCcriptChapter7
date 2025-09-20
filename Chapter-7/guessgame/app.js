var secretNum = 3;

var guessNum = +prompt("Guess any number between 1 to 10");

if(secretNum == guessNum){
    alert("Bingo! Correct answer")
}else if(secretNum > guessNum || secretNum < guessNum){
    alert("Close enough to the correct answer");
}

