gameSeq = [];
userSeq = [];

let key = false;
let level = 0;
let highScore = 0;
let btn = ["pink","blue","red","green"];
h4 = document.querySelector("h4");
h2 = document.querySelector("h2");

document.addEventListener("keypress",function (){
    if(key == false)
    {
        key = true;
        levelUp();
    }

});

function levelUp(){
    if(level>highScore){
       h2.innerText = level;
       highScore = level;
        console.log()
    }
    userSeq = [];
    level++;
    h4.innerText = `Level = ${level}`;

    let randNum = Math.floor(Math.random()*4);
    // console.log(randNum);
    let randClr = btn[randNum];
    let color = document.querySelector(`.${randClr}`);
    // console.log(color);
    // console.log(randNum);
    console.log(color);
    gameSeq.push(color);
    // gameFlash(color);
    document.querySelector("body").style.background = "green";
    gameFlash2();
}

async function gameFlash2() {
    
        for (let i = 0; i <= gameSeq.length - 1; i++) {
            await gameFlash(i);
            console.log("Entered in for loop");
        }
}

async function gameFlash(i) {
    if (gameSeq[i]) {
        gameSeq[i].classList.add("flash");
        // Wait for 1 second before removing the class
        await new Promise(resolve => setTimeout(() => {
            gameSeq[i].classList.remove("flash");
            resolve(); 
        }, 300));
        await new Promise(resolve => setTimeout(() => {
            resolve(); 
        }, 400));
    } else {
        console.log('Button not found!');
    }
}


// function gameFlash2(){
//     for(let i = 0;i<=gameSeq.length-1;i++)
//         {
//             gameFlash();
//             console.log("Entered in for loop");
//             async function gameFlash() {
//                 if (gameSeq[i]) {
//                     await gameSeq[i].classList.add("flash");
//                         setTimeout( async function(){
//                         await gameSeq[i].classList.remove("flash");
//                     }, 1000);  
//                 } else {
//                     console.log('Button not found!');
//                 }
//             }
            
//         }
        
// }

// function gameFlash(btn) {
//     if (btn) {
//         btn.classList.add("flash");
//         setTimeout(function(){
//             btn.classList.remove("flash");
//         }, 300);  
//     } else {
//         console.log('Button not found!');
//     }
// }


function userFlash(btn)
{
    // console.log(userSeq);
    btn.classList.add("flash1");
    setTimeout(function(){
        btn.classList.remove("flash1");
    },300);  
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h4.innerText = `Game Over! Your Score is ${level} , Press Any Key To Start`;
        setTimeout(()=>{
            document.querySelector("body").style.background = "red";
        },150);
        setTimeout(()=>{
            document.querySelector("body").style.background = "white";
        },300);
        setTimeout(()=>{
            document.querySelector("body").style.background = "red";
        },450);
        setTimeout(()=>{
            document.querySelector("body").style.background = "white";
        },600);
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    btn.getAttribute("id");
    userSeq.push(btn);
    console.log(btn);
    checkAns(userSeq.length-1);
    if(userSeq[userSeq.length-1] === gameSeq[userSeq.length-1]){
        console.log("Entered");
    }
}

let btns = document.querySelectorAll(".btn");

if (btns.length > 0) {
    btns.forEach(function (btn) {
        btn.addEventListener("click", btnPress);
    });
} else {
    console.log("Buttons not found!");
}

function reset(){
    gameSeq = [];
    userSeq = [];
    level = 0;
    key = false;
}


