const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

//data
// x = ax + x0
const bird = {
  x: 30,
  y: canvas.height / 2 - 50, //px
  width: 50,
  height: 30,
  vy: 0,    // px/s
  ay: 800, //px/ s2  shetab (a)

}

const columns = [];
const GAP = 150;

const COLUMN_VELOCITY = -200; //px / s
const COLUMN_DISTANCE = 300; //

let isEnd = false

const images = {
  bird: new Image(),
  bg: new Image(),
  column: new Image(),
};
images.bird.src = "bird.png"
images.bg.src = "bg.png"
images.column.src = "column.png"


function random(a,b) {
  return Math.floor(Math.random() * ((b - a + 1))) + a;

}

function addColumnPair() {
  const h = random(10, canvas.height - 10 - GAP);

  columns.push({
    x: canvas.width - 30 ,
    y: 0,
    width: 100,
    height: h,

  }, {
    x: canvas.width - 30,
    y: h + GAP,
    width: 100,
    height: canvas.height - h - GAP,


  })
}

function isCollision(a,b) {

    return !(b.y + b.height < a.y ||
    b.x > a.x + a.width ||

    b.y  > a.y + a.height ||
    b.x + b.width < a.x
    )
}

// game loop
let prevTime = performance.now();
function gameLoop(now = performance.now()) {
  const dt = (now - prevTime) / 1000;
  prevTime = now;


  update(dt);
  render();
  !isEnd && requestAnimationFrame(gameLoop);

}

function update(dt) {
  // a = dv/dt -> dv  = a * dt -> v += dv

  bird.vy += bird.ay * dt;

  // v = ds / dt -> ds = v * dt -> s += ds

  bird.y += bird.vy * dt;

  // columns movement

  for (const col of columns) {

    col.x += COLUMN_VELOCITY * dt;
    if (isCollision(bird, col)) {
      isEnd = true;
    }

  }

  // new column
  const lastColumn = columns[columns.length - 1]
  if (lastColumn.x < canvas.width - COLUMN_DISTANCE) {
    addColumnPair();
   }

  // delete

  if (columns.length > 20) { columns.shift(); columns.shift(); }


}



function render() {
  // sky

   // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  //ctx.fillStyle="lightblue";
  // ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(images.bg, 0, 0, canvas.width, canvas.height)
  // bird
  // ctx.fillStyle="yellow";
  // ctx.fillRect(bird.x, bird.y, bird.width, bird.height)
  ctx.drawImage(images.bird, bird.x, bird.y, bird.width, bird.height)
  // columns
  for (const column of columns) {
    ctx.fillStyle="lightgreen";
    // ctx.fillRect(column.x, column.y, column.width, column.height)
    ctx.drawImage(images.column, column.x, column.y, column.width, column.height)
  }
}

// event handlers

window.addEventListener("keydown",function (e) {
  bird.vy = -400;
})



//start
addColumnPair();
//gameLoop();
requestAnimationFrame(gameLoop);
