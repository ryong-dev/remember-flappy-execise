import './style.css';
const canvas= document.getElementById("g-canvas") as HTMLCanvasElement;
const ctx = canvas.getContext('2d');
if (!ctx) throw new Error("2D context not available");
const drawingContext: CanvasRenderingContext2D = ctx;
const gravity=420; //Gravedad es demasiado. 
const bird = createBirdState();
let lastTime = performance.now();
let gameOver = false;
const pipeSpeed= 100;

function drawBird(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle='yellow';
  ctx.fill();
  ctx.strokeStyle = "black";
  ctx.stroke();
}

function createBirdState(){
  const position= {x:200, y:100};
  const velocityY=0;

  return{
    position,
    velocityY,
  }

}

function drawPipe(ctx:CanvasRenderingContext2D) {

  // Altura donde termina la abertura y empieza el tubo de abajo: 150 + 130 = 280
  const botPipe= pipe.position.startY + pipe.size;
  ctx.fillStyle = 'green';
  ctx.fillRect(pipe.position.x, 0, pipe.width, pipe.position.startY);
  // Su alto es lo que falta hasta el piso: 400 - 280 = 120
  ctx.fillRect(pipe.position.x, botPipe, pipe.width, canvas.height - botPipe);
}

function pipeState(){
  // x: posición horizontal del par. startY: altura donde empieza la abertura.
  const position={x:400,startY:150};
  const size = 130; // Abertura entre los dos tubos
  const width = 40; // Ancho de los tubos

  return{
    position,
    size,
    width
  }
}

const pipe = pipeState();

function scrollOnX(dt:number){
pipe.position.x -= dt*pipeSpeed;

}


function updatePosition(dt:number){

  bird.velocityY += gravity * dt;
  bird.position.y += bird.velocityY * dt;

}

function movementKeys(event:KeyboardEvent){ //Cambiar a keypressed para que aumente un poco mas b  si se mantiene como el flappy original

  if(event.code !== "Space" || event.repeat) return;

  if(gameOver){
    resetGame();
    return;
  }

  bird.velocityY = -250;
}

window.addEventListener("keydown",movementKeys);


function checkBoundaries (radius:number){

  const hitTop = bird.position.y - radius <=0;
  const hitBottom = bird.position.y + radius >= canvas.height;

  return hitBottom || hitTop ;

}

// function checkPipeCollision(){ 

  
// }

function checkCollision(hitBoundary:boolean, hitPipe:boolean){

  return hitBoundary || hitPipe;

}

function resetGame():void{
  
  bird.position.x = 200;
  bird.position.y = 100;
  bird.velocityY = 0;

  pipe.position.x=400;

  gameOver=false;
  lastTime=performance.now();
 requestAnimationFrame(gameloop);
  
}

resetGame();

function gameloop (currentTime:number){
    const dt= Math.min((currentTime - lastTime)/1000, 0.2);
    lastTime = currentTime;

  if (!gameOver){
    updatePosition(dt);
    scrollOnX(dt)

    gameOver=checkCollision(
      checkBoundaries(20),
      false
    );
  }

  drawingContext.clearRect(0, 0, canvas.width, canvas.height);
  drawBird(drawingContext,bird.position.x, bird.position.y, 20);
  drawPipe(drawingContext);


  if (!gameOver){
    requestAnimationFrame(gameloop);
  }
}

