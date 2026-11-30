var buttonColors = ["red", "blue", "green", "yellow"];

var gamePattern = [];

var userClickedPattern = [];

var level = 0;

var started = 0;


$(document).on("keydown", startGame);
$("#startGameButton").on("click", startGame);

$(".btn").on("click", function () {

    var colourClicked = this.id;
    userClickedPattern.push(colourClicked);
    playSound(colourClicked);
    animatePress(colourClicked);
    checkAnswer(userClickedPattern.length - 1);
});

function startGame() {
    if (!started) {
      setTimout(function() {
      } , 1000);
      nextSequence();
      started = true
      $("#startGameButton").addClass("hide");
      $(".btn").removeClass("hide").css("display", "");
    }
}

function nextSequence() {
    userClickedPattern = [];
    level++;
    $("h1").text("Level " + level);
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColors[randomNumber];
    $("#" + randomChosenColour).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
    gamePattern.push(randomChosenColour);

}

function playSound(colour) {
    var audio = new Audio("./sounds/" + colour + ".mp3");
    audio.play()
}

function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");
    setTimeout(function () {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

function checkAnswer(currentLevel) {
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }
    } else {
        startOver();
    }
}

function startOver() {
    level = 0;
    gamePattern = [];

    const soundWrong = new Audio("./sounds/wrong.mp3");
    soundWrong.play();

    $("body").addClass("game-over");

    $("h1").text("Game Over, Press Any Key to Restart or Click on the button");

    setTimeout(function () {
        $("body").removeClass("game-over");
    }, 200);

    started = false;
    $("#startGameButton").removeClass("hide");
    $(".btn").stop(true, true).css("display", "").addClass("hide");
}
