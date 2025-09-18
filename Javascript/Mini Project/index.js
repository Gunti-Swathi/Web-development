
let gamSeq=[];
let userSeq=[];
let started=false;
let level=0;
let score=0;
let h3=document.querySelector("h3");
let h2=document.querySelector("h2");
let btns=["red","yellow","green","purple"];
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game started");
        started=true;
    }
    levelUp();
});
function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    let randnum=Math.floor(Math.random()*3);
    randcolor=btns[randnum];
    gamSeq.push(randcolor);
    console.log(gamSeq);
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randnum);
    // console.log(randcolor);
    // console.log(randbtn);

    
    blink(randbtn);


    
}
function blink(randbtn){
    randbtn.classList.add("blink");
    setTimeout(function(){
        randbtn.classList.remove("blink");
    },250);
}

function userClick(){
    let btn = this;
    // console.log(btn);
    blink(btn);
    let btnColor=btn.getAttribute("id");
    console.log(btnColor);
    userSeq.push(btnColor);
    checkAns(userSeq.length-1);


}
let btnse= document.querySelectorAll(".btn");
for(btn of btnse){
    btn.addEventListener("click",userClick);

}

function checkAns(idx){
    if(userSeq[idx]===gamSeq[idx]){
        if(userSeq.length==gamSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h3.innerHTML=`Game over! Your score was <b>${level}</b> <br> Press any key to start again`;
        score=Math.max(score,level);
        h2.innerText=`Highest Score : ${score}`;
        document.querySelector("body").style.backgroundColor="red";

        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150)
        reset();
        
    }
    

}
function reset(){
    started=false;
    level=0;
    userSeq=[];
    gamSeq=[];
    
}


