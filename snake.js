const gameboard = document.querySelector("#gameboard")
const ctx= gameboard.getContex("2d")
const scoreText = document.querySelector("scoreText")
const resetbutton = document.querySelector("resetbutton")
const gamewidth = gameboard.width;
const gameheight = gameboard.clientHeight;
const boardBackground= "lightgreen";
const snakecolor = "red";
const Astrophagecolor = "black"
const unitsize = 20;
let running = false;
let xVelocity = unitsize;
let yVelocity = 0;
let foodX;
let foodY;
let score=0;

let snake = [
    {x: unitsize * 4, y:0},
    {x: unitsize *3, y:0},
    {x:unitsize * 2, y:0},
    {x:unitsize, y:0},
    {x:0, y:0}
]

window.addEventListener("keydown", changeDirection);
resetbutton.addEventListener("click", resetGame);

gameStart();

function gameStart(){};
function nextTick(){};
function clearBoard(){};
function createfood(){
    function randomFood(min, max){
        const randNum = Math.round((Math.random() * (max - min) + min)/  unitsize) * unitsize
        return randNum
    }
    foodX = randomFood(0,gamewidth - unitsize)
    console.log(foodX);
};
function drawfood(){};
function movesnake(){};
function drawsnake(){};
function changeDirection(){};
function checkgameover(){};
function displayGameover(){};
function resetGame(){};