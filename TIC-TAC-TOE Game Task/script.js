let player1 = document.getElementById("player1");
let player2 = document.getElementById("player2");
let startBtn = document.getElementById("start-btn");
let currentTurn = document.getElementById("turn");
let boxes = document.querySelectorAll(".box");
let result = document.getElementById("result");
let restartBtn = document.getElementById("restart-btn");
let resultContainer = document.querySelector(".result-container");

let turnX = true;
let user1 = "";
let user2 = "";

let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

startBtn.addEventListener("click", () => {
  user1 = player1.value;
  user2 = player2.value;

  if (user1 === "" || user2 === "") {
    alert("Please Enter Player Name");
    return;
  }
});

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (player1.value == "" && player2.value == "") {
      alert("Sorry Don't Start The Game Before Player Names");
      return;
    }

    if (turnX) {
      box.textContent = "X";
      currentTurn.textContent = `${user1}'s Turn`;
      box.style.color = "purple";
      turnX = false;
    } else {
      box.textContent = "O";
      currentTurn.textContent = `${user2}'s Turn`;
      box.style.color = "green";
      turnX = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

function restartGame() {
  turnX = true;
  user1 = "";
  user2 = "";
  player1.value = "";
  player2.value = "";
  currentTurn.textContent = "";
  resultContainer.classList.add("hidden");
  enableBoxes();
}

function dissableBoxes() {
  for (let box of boxes) {
    box.disabled = true;
  }
}

function enableBoxes() {
  for (let box of boxes) {
    box.disabled = false;
    box.textContent = "";
  }
}

function showWinner(winner) {
  if (winner == "X") {
    result.textContent = `Winner Is ${user1}`;
  } else {
    result.textContent = `winner Is ${user2}`;
  }
  resultContainer.classList.remove("hidden");
  dissableBoxes();
}

function checkWinner() {
  for (let patterns of winPatterns) {
    console.log(patterns);

    let pos1 = boxes[patterns[0]].textContent;
    let pos2 = boxes[patterns[1]].textContent;
    let pos3 = boxes[patterns[2]].textContent;

    console.log(pos1, pos2, pos3);

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        console.log("winner", pos1);
        showWinner(pos1);
        return;
      }
    }
  }
  let allFilled = true;
  for (let box of boxes) {
    if (box.textContent == "") {
      allFilled = false;
      break;
    }
  }
  if (allFilled) {
    result.textContent = `Game Is Drawn`;
    resultContainer.classList.remove("hidden");
  }
}

restartBtn.addEventListener("click", () => {
  restartGame();
});
