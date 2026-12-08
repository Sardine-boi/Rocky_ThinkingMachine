const Astrophageimg = new Image();
Astrophageimg.src = "astrophage img proper.png ";

const gameboard = document.querySelector("#gameboard")
const ctx= gameboard.getContext("2d")
const scoreText = document.querySelector("#scoreText")
const resetbutton = document.querySelector("#resetbutton")
const gamewidth = gameboard.width;
const gameheight = gameboard.height;
const boardBackground= "#0a0e1a";
const snakecolor = "#ff2a55";
const Astrophagecolor = "#ffb703"
const unitsize = 20;
let running = false;
let xVelocity = unitsize;
let yVelocity = 0;
let AstroX;
let AstroY;
let score= 0;

let snake = [
    {x: unitsize * 4, y:0},
    {x: unitsize *3, y:0},
    {x:unitsize * 2, y:0},
    {x:unitsize, y:0},
    {x:0, y:0}
]

window.addEventListener("keydown", changeDirection);
resetbutton.addEventListener("click", resetGame);



function gameStart(){
    running = true;
    scoreText.textContent = score;
    createAstro();
    drawAstro();
    nextTick();

};

function nextTick(){
    if(running){
        setTimeout(()=> {
        clearBoard();
        drawAstro();
        movesnake();
        drawsnake();
        checkgameover();
        nextTick();
        
    }, 150)
}
else{
    displayGameover();
}
};

function clearBoard(){
     ctx.clearRect(0, 0, gamewidth, gameheight);
};

function createAstro(){
    function randomFood(min, max){
        const randNum = Math.round((Math.random() * (max - min) + min)/  unitsize) * unitsize;
        return randNum
    }
    AstroX = randomFood(0,gamewidth - unitsize);
    AstroY = randomFood(0,gameheight - unitsize);
    
};

function drawAstro(){
     const radius = unitsize / 2; // Slightly smaller than a grid square so it looks like an orb!
    const centerX = AstroX + unitsize / 2;
    const centerY = AstroY + unitsize / 2;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.shadowBlur = 16;
    ctx.shadowColor = "#1d3681";
    ctx.fillStyle = "#1c1c60";
    ctx.fill();
    ctx.shadowBlur = 0;
};
function movesnake(){
    const head = {x: snake[0].x + xVelocity,
                  y: snake[0].y + yVelocity
    };
    snake.unshift(head);
    if(snake[0].x == AstroX &&snake[0].y == AstroY){
        score +=1
        scoreText.textContent = score;
        createAstro();
    }
    else{
        snake.pop();
    }
};

function drawsnake(){
    ctx.fillStyle = snakecolor;
    ctx.shadowBlur = 14;  
    ctx.shadowColor = "#ff2a55"

    snake.forEach(snakePart =>{
        ctx.fillRect(snakePart.x, snakePart.y, unitsize, unitsize)
    });

    ctx.shadowBlur = 0;


};

function changeDirection(event){
  
  const keyPressed =  event.keyCode;
  const LEFT = 37;
  const RIGHT = 39;
  const UP = 38;
  const DOWN = 40;

  const goingUp = (yVelocity == -unitsize);
  const goingDown = (yVelocity == unitsize);;
  const goingRight = (xVelocity == unitsize);
  const goingLeft = (xVelocity == -unitsize);

  switch(true){
      case(keyPressed == LEFT && !goingRight):
            event.preventDefault();
            xVelocity = -unitsize;
            yVelocity= 0;
            break;
      case(keyPressed == UP && !goingDown):
            event.preventDefault();
            xVelocity = 0;
            yVelocity= -unitsize;
            break; 
      case(keyPressed == RIGHT && !goingLeft):
            event.preventDefault();
            xVelocity = unitsize;
            yVelocity= 0;
            break; 
        
      case(keyPressed == DOWN && !goingUp):
            event.preventDefault();
            xVelocity = 0;
            yVelocity= unitsize;
            break; 
  }
      
};

function checkgameover(){
    switch(true){
        case(snake[0].x < 0):
            running=false;
            break;

        case(snake[0].x >= gamewidth):
            running =false;
            break;
        
        case(snake[0].y < 0):
            running =false;
            break;

        case(snake[0].y >= gameheight):
            running =false;
            break;

    }

    for(let i = 1; i < snake.length; i+=1){
        if(snake[i].x == snake[0].x &&snake[i].y == snake[0].y){
            running=false;
        }
    }
};

function displayGameover(){
    ctx.font = "20px Hailmarytitle";
    ctx.fillstyle = "blue";
    ctx.textAlign = "center";
    ctx.fillText("Eradicated", gamewidth / 2, gameheight / 2);
    running = false;
};

function resetGame(){
    score = 0
    xVelocity = unitsize;
    yVelocity = 0;
    snake = [
    {x: unitsize * 4, y:0},
    {x: unitsize *3, y:0},
    {x:unitsize * 2, y:0},
    {x:unitsize, y:0},
    {x:0, y:0}
]

    gameStart();

};
