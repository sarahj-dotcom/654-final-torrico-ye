// this runs when a button is clicked
function checkAnswer(id, correct, hint) {
  var box = document.getElementById(id);
  var msg = "";

  if (correct == true) {
    msg = "Correct! " + hint;
  } else {
    msg = "Try again. " + hint;
  }

  box.innerHTML = msg;
}
