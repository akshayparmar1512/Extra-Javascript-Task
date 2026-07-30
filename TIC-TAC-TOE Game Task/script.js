let player1 = document.getElementById("player1");
let player2 = document.getElementById("player2");
let startBtn = document.getElementById("start-btn");
let currentTurn = document.getElementById("turn");
let player1Name = document.querySelector(".player1-name");
let player2Name = document.querySelector(".player2-name");
let gameBtns = document.querySelectorAll(".box");

let turnX = true;
let user1 = "";
let user2 = "";

let winPatterns = [];

startBtn.addEventListener("click", () => {
  user1 = player1.value;
  user2 = player2.value;

  if (user1 === "" || user2 === "") {
    alert("Please Enter Player Name");
    return;
  }
  player1.value = "";
  player2.value = "";

  player1Name.textContent = user1;
  player2Name.textContent = user2;
});

gameBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (turnX) {
      btn.textContent = "X";
      currentTurn.textContent = `${user1} Turn's`;
      turnX = false;
      btn.disabled = true;
    } else {
      btn.textContent = "O";
      currentTurn.textContent = `${user2} Turn's`;
      turnX = true;
      btn.disabled = true;
    }
  });
});
