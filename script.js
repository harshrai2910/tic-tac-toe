let btn = document.querySelectorAll(".btn");
let turn = true;

btn.forEach((e) => {
  e.addEventListener("click", () => {
    if (e.innerHTML !== "") return;
    if (turn) {
      e.textContent = "0";
      turn = false;
    } else {
      e.textContent = "X";
      turn = true;
    }

    winner();
  });
});

let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const winner = () => {
  let won = false;
  winPatterns.forEach((pattern) => {
    let pos1 = btn[pattern[0]].textContent;
    let pos2 = btn[pattern[1]].textContent;
    let pos3 = btn[pattern[2]].textContent;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        document.querySelector(".Winner").textContent = `Winner : ${pos1} 😃`;
        btn.forEach((b) => (b.disabled = true));
        won = true;
      }
    }
  });

  if (!won) {
    let count = 0;
    btn.forEach((e) => {
      if (e.textContent !== "") {
        count++;
      }
    });

    if (count === 9) {
      document.querySelector(".Winner").textContent = `Match Tie 😮‍💨`;
    }
  }
};

document.querySelector(".reset").addEventListener("click", () => {
  btn.forEach((e) => {
    e.textContent = "";
    e.disabled = false;
  });
  document.querySelector(".Winner").textContent = "Start Playing 😄";
});
