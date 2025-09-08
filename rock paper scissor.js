let userscore=0;
let compscore=0;

const choices= document.querySelectorAll(".choice");
const msg=document.querySelector('#msg');

const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");


const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};



const showWinner = (userWin,userChoice,compChoice) =>{
if(userWin){
  console.log("You won");
  userscore++;
  userScorePara.innerText=userscore;
  msg.innerText=`You won! Your ${userChoice} beats ${compChoice}`;
  msg.style.background="Green";
}
else{
  console.log("Computer won");
  compscore++;
    compScorePara.innerText=compscore;
  msg.innerText=`Computer won!  ${compChoice} beats your ${userChoice}`;
    msg.style.background="Red";
}
};

const drawGame = ()=> {
console.log("Game is draw");
msg.innerText="Game is draw!! Play again";
msg.style.background="Orange";
};


const playGame=(userChoice) =>{
    console.log("User choice=",userChoice);
    const compChoice=genCompChoice();
    console.log("computer choice=",compChoice);

    if (userChoice === compChoice) {
    //Draw Game
    drawGame();
  } 
  else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
    };
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});



  

