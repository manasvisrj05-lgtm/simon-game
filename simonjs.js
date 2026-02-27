let gameSeq=[];
let userSeq=[];
let btns=["red","green","yellow","blue"];
let started=false;
let level=0;
let h3=document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game has started");
        started=true;
        levelUp();
    }
})

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;

    let randomIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randomIdx];
    let randbtn=document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq)
    gameFlash(randbtn);
}

function checkAns(btn,idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length ===gameSeq.length){
            setTimeout(levelUp,500);
        }
    }else{
        btn.classList.add("userflashwrong");
        setTimeout(function(){
            btn.classList.remove("userflashwrong");
        },250);
        h3.innerHTML=`<h2>GAME OVER !! <b>Your score was ${level-1}</b></h2> <br>Press any key to start`;
        document.querySelector("body").classList.add("out");
        setTimeout(function(){
            document.querySelector("body").classList.remove("out");
        },250)
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    let click=btn.getAttribute("id");
    userSeq.push(click);
    checkAns(btn,userSeq.length-1);
}

let allBtns =document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];

}