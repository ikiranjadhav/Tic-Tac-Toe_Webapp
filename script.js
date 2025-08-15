let btn = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let gameOver =document.querySelector("#over");
let winner=document.querySelector("#winner");
let section0 =document.querySelector(".section-0")
let turnO = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],

];
const resetgame=()=>{
    turnO = true;
    enableboxs();
    section0.classList.add("hide");
}

const enableboxs =()=>{
    for(box of btn){
        box.disabled=false;
        box.innerText="";

    }
}
resetBtn.addEventListener("click",resetgame);
gameOver.addEventListener("click",resetgame);
btn.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkwinner();
    });
});
const disableboxs =()=>{
    for(box of btn){
        box.disabled=true;

    }
}
const showWinner=(win)=>{
winner.innerText=`congraculation, winner is "${win}" `;
section0.classList.remove("hide");
  disableboxs();
};

function checkwinner() {
    for (pattern of winPatterns) {

                box1 = btn[pattern[0]].innerText;
                box2 = btn[pattern[1]].innerText;
                box3 = btn[pattern[2]].innerText;


        if(box1!=""&&box2!=""&&box3!="")  {
            if(box1===box2 && box2==box3){

                showWinner(box1);
            
            }
    }
  

        let filledbox=0;
        for( let box of btn){

            if(box.innerText!=""){
                filledbox++;
            }
        }
                if(filledbox === 9){
                    winner.innerText=` this game is draw `;
                    section0.classList.remove("hide");
                }
            }
        }
    
