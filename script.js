console.log("Welcome to Tic Tac Toe");

let audioTurn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");

let turn = "X";
let isgameover = false;

const boxes = document.querySelectorAll(".box");
const boxtexts = document.querySelectorAll(".boxtext");
const info = document.querySelector(".info");
const reset = document.getElementById("reset");
const line = document.querySelector(".line");
const winnerImg = document.querySelector(".imgbox img");

const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};

const playAudio = (audio) => {
    audio.currentTime = 0;

    audio.play().catch(() => {});
};

const checkWin = () => {

    for (let pattern of wins) {

        let [a, b, c] = pattern;

        if (
            boxtexts[a].innerText !== "" &&
            boxtexts[a].innerText === boxtexts[b].innerText &&
            boxtexts[b].innerText === boxtexts[c].innerText
        ) {

            info.innerText = boxtexts[a].innerText + " Won!";

            isgameover = true;

            boxes[a].classList.add("winner");
            boxes[b].classList.add("winner");
            boxes[c].classList.add("winner");

            showWinningLine(pattern);
            line.style.display = "block";

            winnerImg.style.width = "200px";

            playAudio(gameover);

            return true;
        }

    }

    return false;
};

const showWinningLine = (pattern) => {

    line.style.width = "90%";
    line.style.left = "5%";
    line.style.top = "50%";
    line.style.transform = "translateY(-50%)";

    if (pattern[0] === 0) {

        if (pattern[1] === 1) {
            line.style.top = "16.67%";
        }

        else if (pattern[1] === 3) {
            line.style.left = "16.67%";
            line.style.width = "90%";
            line.style.transform = "translate(-50%, -50%) rotate(90deg)";
        }

        else if (pattern[1] === 4) {
            line.style.transform = "translateY(-50%) rotate(45deg)";
        }

    }

    else if (pattern[0] === 1) {
        line.style.top = "50%";
    }

    else if (pattern[0] === 2) {

        if (pattern[1] === 5) {
            line.style.left = "83.33%";
            line.style.transform = "translate(-50%, -50%) rotate(90deg)";
        }

        else {
            line.style.transform = "translateY(-50%) rotate(-45deg)";
        }

    }

    else if (pattern[0] === 3) {
        line.style.top = "50%";
        line.style.left = "16.67%";
        line.style.transform = "translate(-50%, -50%) rotate(90deg)";
    }

    else if (pattern[0] === 4) {
        line.style.top = "50%";
        line.style.left = "50%";
        line.style.transform = "translate(-50%, -50%) rotate(90deg)";
    }

    else if (pattern[0] === 6) {
        line.style.top = "83.33%";
    }

};

const checkDraw = () => {

    let isDraw = [...boxtexts].every(box => box.innerText !== "");

    if (isDraw && !isgameover) {

        info.innerText = "Game Draw!";

        isgameover = true;

        playAudio(gameover);

    }

};

boxes.forEach((box) => {

    box.addEventListener("click", () => {

        let boxtext = box.querySelector(".boxtext");

        if (boxtext.innerText === "" && !isgameover) {

            boxtext.innerText = turn;

            playAudio(audioTurn);

            if (checkWin()) {
                return;
            }

            checkDraw();

            if (!isgameover) {

                turn = changeTurn();

                info.innerText = "Turn for " + turn;

            }

        }

    });

});

reset.addEventListener("click", () => {

    boxtexts.forEach((element) => {
        element.innerText = "";
    });

    boxes.forEach((box) => {
        box.classList.remove("winner");
    });

    turn = "X";

    isgameover = false;

    info.innerText = "Turn for X";

    line.style.width = "0";
    line.style.display = "none";

    line.style.transform = "translateY(-50%)";

    winnerImg.style.width = "0";

});