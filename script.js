let stone=document.getElementById("stone");
let paper=document.getElementById("paper");
let scissor=document.getElementById("scissors");
let userScore=localStorage.getItem("userscore") ? parseInt(localStorage.getItem("userscore")) : 0;
let computerScore=localStorage.getItem("computerscore") ? parseInt(localStorage.getItem("computerscore")) : 0;

stone.addEventListener("click",function(){
    game_map("stone");
});

paper.addEventListener("click",function(){
    game_map("paper");
});

scissor.addEventListener("click",function(){
    game_map("scissor");
})

function clr(){
    userScore=0;
    computerScore=0;
    document.getElementById("player_score").innerHTML=userScore;
    document.getElementById("computer_score").innerHTML=computerScore;
    document.getElementById("input_result").value="result";
    document.getElementById("input_result").style.backgroundColor="purple";
    localStorage.setItem("userscore","0");
     localStorage.setItem("computerscore","0");
}
const  game_map=(user)=>{
    let display=document.getElementById("input_result");
    let s_user=document.getElementById("player_score");
    let s_computer=document.getElementById("computer_score");
    
    let user_choice=user;
   
   
    let a=["paper","scissor","stone"];
   sys_choice=Math.floor(Math.random()*3);
   
   if(user_choice===a[sys_choice])
   {
    display.value="draw  match";
    display.style.backgroundColor="purple";
   }

   else if((user_choice==="stone" && a[sys_choice]==="scissor") || (user_choice==="paper" && a[sys_choice]==="stone") || (user_choice==="scissor" && a[sys_choice]==="paper"))
   {
    display.value=`User Wins, ur ${user_choice} beats ${a[sys_choice]}`;
    userScore++;
    s_user.innerHTML=userScore;
    localStorage.setItem("userscore",userScore);
    display.style.backgroundColor="green";

   }

   else{
    display.value=`Computer Wins, ${a[sys_choice]} beats ur ${user_choice}`;
    computerScore++;
    display.style.backgroundColor="red";
     localStorage.setItem("computerscore",computerScore);
    s_computer.innerHTML=computerScore;
   }
}

window.onload=function(){
 let userScore=document.getElementById("player_score").innerHTML=localStorage.getItem("userscore") || 0;
    let computerScore=document.getElementById("computer_score").innerHTML=localStorage.getItem("computerscore") || 0;
       
}