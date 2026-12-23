const canvas = document.querySelector('canvas');
const ctx = canvas.getContext("2d");

// Application state
const plane = {
  x: 0,
  y: 20,
  width: 60,
  height: 30,
  vx: 0,
  img: new Image(),
};
const parcel = {
  x: 0,
  y: plane.y + plane.height,
  width: 30,
  height: 30,
  vx: 0,
  vy: 0,
  ay: 0,
  img: new Image(),
};
const house = {
  x: 400,
  y: canvas.height - 120,
  width: 100,
  height: 100,
  img: new Image(),
};
let gameState = 0; // 0-start, 1-moving, 2-dropping, 3-hit, 4-missed

let message = "";

// ================= Game loop =====================

// Time-based animation (from the lecture slide)
let lastFrameTime = performance.now();

function next(currentTime = performance.now()) {
  const dt = (currentTime - lastFrameTime) / 1000; // seconds
  lastFrameTime = currentTime;

  update(dt); // Update current state
  render(); // Rerender the frame

  !isEnd() &&  requestAnimationFrame(next);
}

// Start the loop
plane.img.src = "plane.png";
house.img.src = "house.png";
parcel.img.src = "parcel.png";
const background = new Image();
background.src= "bg.jpg"


next();


document.addEventListener("click", game);


function game() {

  switch (gameState) {
    case 0:
     plane.vx = 200 ;
     parcel.vx = 200;
      break;
    case 1:
      parcel.ay = 800;
      break;
      case 2:
      break;
      case 3:
      plane.vx = 0 ;
      parcel.vx = 0;
      parcel.ay = 0;

      break;
      case 4:
        plane.vx = 0 ;
        parcel.vx = 0;
        parcel.ay = 0;
      break;

    default:
      break;
  }

  gameState += 1
}



function update(dt) {

  plane.x += plane.vx * dt;
  parcel.x += parcel.vx * dt;
  parcel.vy += parcel.ay * dt;
  parcel.y += parcel.vy * dt;

  if (isCollision(parcel, house)) {
    gameState = 3

    message = "delivered"
  }
  else if (missed(parcel)) {
    gameState = 4

    message = "missed"
  }



}

function render() {
  //background
  ctx.fillStyle = "lightblue"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height)

  // plain
  ctx.fillStyle="red";
  ctx.fillRect(plane.x, plane.y, plane.width, plane.height)
  ctx.drawImage(plane.img, plane.x, plane.y, plane.width, plane.height)

    // box
  ctx.fillStyle="yellow";
  ctx.fillRect(parcel.x, parcel.y, parcel.width, parcel.height)
  ctx.drawImage(parcel.img, parcel.x, parcel.y, parcel.width, parcel.height)

    // house
  ctx.fillStyle="brown";
  ctx.fillRect(house.x, house.y, house.width, house.height)
  ctx.drawImage(house.img, house.x, house.y, house.width, house.height)

  // message
      // Set text properties
      ctx.font = "48px Arial"; // Font size and family
      ctx.fillStyle = "blue"; // Text color

      // Write the letter "A" at coordinates (50, 100)
      ctx.fillText(message, 50, 100);

}



// =============== Utility functions =================

function isCollision(box1, box2) {
  return !(
    box2.y + box2.height < box1.y ||
    box1.x + box1.width < box2.x ||
    box1.y + box1.height < box2.y ||
    box2.x + box2.width < box1.x
  );
}

function missed(box1) {
  return (
    box1.y + box1.height > canvas.height ||

    box1.x + box1.width > canvas.width
  );


}

function isEnd() {
  return gameState === 3 || gameState === 4
}
