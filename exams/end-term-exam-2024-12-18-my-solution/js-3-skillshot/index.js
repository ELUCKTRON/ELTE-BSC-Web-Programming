const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const mage = {
  x: 200,
  y: 400,
  width: 100,
  height: 100,
  img: new Image(),
};

const target = {
  x: 0,
  vx: 50,
  y: 50,
  width: 40,
  height: 60,
  rootedUntil: null,
  img: new Image(),
};

let projectile = null;

mage.img.src = "mage.png";
target.img.src = "target.png";


mousePosition =  {x:0,y:0};

canvas.addEventListener("mousemove",function (event){
  mousePosition.x = event.offsetX
  mousePosition.y = event.offsetY

})

canvas.addEventListener("click",function (event) {

  projectile = getInitialProjectileData(event);

})

function render(mouse) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // mage
  ctx.fillStyle="red";
 // ctx.fillRect(mage.x, mage.y, mage.width, mage.height)
  ctx.drawImage(mage.img, mage.x, mage.y, mage.width, mage.height)

    // target
  ctx.fillStyle="yellow";
 // ctx.fillRect(target.x, target.y, target.width, target.height)
  ctx.drawImage(target.img, target.x, target.y, target.width, target.height)

 ctx.fillStyle = "blue";
  ctx.beginPath()
  ctx.moveTo(mage.x,mage.y)
  ctx.lineTo(mousePosition.x,mousePosition.y)
  ctx.stroke()


  if(projectile){
    ctx.fill = "red";
    ctx.beginPath();
    ctx.arc(projectile.x,projectile.y,projectile.r,0, 2 * Math.PI)
    ctx.stroke();
    // cant draw but it works
    //console.log(projectile)
  }
  

}

function update(dt) {

  target.x += target.vx * dt;
  if(target.x > canvas.width || target.x < 0) { target.vx *= -1}

  if(projectile) { 
    projectile.x = projectile.vx * dt;
    projectile.y = projectile.vy * dt;

    if(checkCollision(projectile,target)){

      console.log("hit")
      projectile = null;
    }

   }

   
}

let last = performance.now();

function next() {
  const now = performance.now();
  const dt = (now - last) / 1000;
  update(dt);
  render();
  last = now;
  requestAnimationFrame(next);
}

next();

function getInitialProjectileData(e) {
  return {
    x: 250,
    y: 400,
    r: 15,
    vx:
      300 *
      Math.cos(Math.atan((400 - e.offsetY) / (250 - e.offsetX))) *
      (e.offsetX < 250 ? -1 : 1),
    vy:
      300 *
      Math.sin(Math.atan((400 - e.offsetY) / (250 - e.offsetX))) *
      (e.offsetX < 250 ? -1 : 1),
  };
}

function checkCollision(circle, rectangle) {
  const closestX = Math.max(
    rectangle.x,
    Math.min(circle.x, rectangle.x + rectangle.width)
  );
  const closestY = Math.max(
    rectangle.y,
    Math.min(circle.y, rectangle.y + rectangle.height)
  );
  const distanceX = circle.x - closestX;
  const distanceY = circle.y - closestY;
  return distanceX ** 2 + distanceY ** 2 <= circle.r ** 2;
}