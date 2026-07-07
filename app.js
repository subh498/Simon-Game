let gameseq = [];
let userseq = [];

let btns=["yellow", "red", "green", "purple" ];


let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keydown", function () {
    console.log("Key Pressed");

    if (!started) {
        console.log("game is started");
        started = true;
        levelup();
    }
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
        btn.classList.remove("flash");
    },200);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function (){
        btn.classList.remove("userflash");
    },200);
}

function levelup() {
    userseq=[];
    level++;
    h2.innerText = `Level ${level}`;


    let random= Math.floor(Math.random()*4);
    let randomcolor= btns[random];
    let randbtn=document.querySelector(`.${randomcolor}`);
    // console.log(`${randomcolor}`);
    // console.log(`${randbtn}`);
    gameseq.push(randomcolor);
    gameflash(randbtn); 
}   


function checkAns(idx){
    // console.log("curr level :", level);
    // let idx=level-1;
    if(userseq[idx]==gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup,1000);
        }
        console.log("same value");
    }else{
        h2.innerHTML=`Game Over! , Your Score was <b>${level}</b> <br> Press any key to start.`;

        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}


function btnPress(){
    let btn=this;
    userflash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameseq=[];
    userseq=[];
    level=0;
}