let gamesPlayed=0  ;
let userWins = 0;
let computerWins= 0;

const userChoicePara = document.getElementById("user_choice_para");
const computerChoicePara = document.getElementById("comp_choice_para");
const resultPara = document.getElementById("result_para");
const gamesCount=document.getElementById("games_count_para");
const userScore=document.getElementById("user_score_para");
const computerScore=document.getElementById("computer_score_para");



function playGame(UserChoice){
    let options =["rock","paper","scissor"];
    const randomNum = Math.floor(Math.random() *3); //0,1,2

    let computerChoice = options[randomNum]; //randomNum- 0,1,2
    userChoicePara.innerText="User choice: "+ UserChoice;
    computerChoicePara.innerText ="Computer choice: " + computerChoice;

    
   

    if(UserChoice === computerChoice){
      resultPara.innerText= "Result :It's Draw!😊";
    }else if(
        ( UserChoice==="rock" && computerChoice==="scissor")||
        (UserChoice==="paper" && computerChoice==="rock")||
        (UserChoice==="scissor" && computerChoice==="paper")){
        resultPara.innerText ="Result : You won! 🤩";
        userWins++;
        userScore.innerText="Your Wins: 0"+ userWins;
        
       
    }else {
        resultPara.innerText= "Result : You lost! 😢";
        computerWins++;
        computerScore.innerText ="Computer Wins: 0"+ computerWins;

    }
    gamesPlayed++;
    gamesCount.innerText="Games Played : 0"+ gamesPlayed;
   

}
function resetGame() {
    gamesPlayed= 0;
    userWins= 0;
    computerWins= 0;

    gamesCount.innerText=" Games Played :0" + gamesPlayed;
    userScore.innerText=" Your Wins: 0" + userWins;
    computerScore.innerText=" Computer Wins :0" + computerWins;
    userChoicePara.innerText="User choice: ";
    computerChoicePara.innerText ="Computer choice: ";
    resultPara.innerText ="result: ";
    }







