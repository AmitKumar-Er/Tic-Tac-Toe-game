let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#resetBtn");
let newGameBtn=document.querySelector("#newBtn");
let msgBox=document.querySelector(".msgBox");
let msg=document.querySelector("#msg");


let turnO=true; // two players 'O' and 'X'

const winningPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetgame =()=> {
    turnO=true;
    enableBoxes();
    clickCount=0;
    msgBox.classList.add("hide");
    
}
const noWinner=()=>{
    msg.innerText= `The game is draw 🙌  `;
    msgBox.classList.remove("hide");
    clickCount=0;
}

const showWinner=(winner)=>{
    msg.innerText= `Congratulations👏, Winner is ${winner}`;
    msgBox.classList.remove("hide");
    clickCount=0;
}

const disableBoxes=()=>{
    for(box of boxes){box.disabled=true;}
}
const enableBoxes=()=>{
    for(box of boxes){box.disabled=false;
        box.innerText="";
        box.style.backgroundImage="";
    }

}
const checkWinner= ()=>{
    let conditionCheck=0;
    
    for(pattern of winningPatterns){

        
            p1Val = boxes[pattern[0]].innerText;
            p2Val = boxes[pattern[1]].innerText;
            p3Val = boxes[pattern[2]].innerText;

            if(p1Val!= "" && p2Val!="" && p3Val!=""){
                if(p1Val===p2Val && p2Val===p3Val){
                    disableBoxes();
                    console.log("winner",p1Val);
                    showWinner(p1Val);
                    conditionCheck=0;
                }
            }
            conditionCheck++;
            
        }     
        if(conditionCheck===8 && clickCount===9){
            noWinner(); 
            console.log("The game is draw 🙌 ");
            conditionCheck=0;
            clickCount=0;
        }
}

let clickCount=0;

let playNow=(box)=>{
    box.addEventListener("click",()=>{console.log("box was clicked");
        if(turnO){
            box.innerText="O";
             turnO=false;
            box.style.backgroundImage="url('Obackground.jpg')";
        }
        else{
            box.innerText="X"; turnO=true;
            box.style.backgroundImage="url('Xbackground.jpg')";
        }
        box.disabled=true;
        clickCount++;
        checkWinner();
    })
}
boxes.forEach(playNow);

newGameBtn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);

