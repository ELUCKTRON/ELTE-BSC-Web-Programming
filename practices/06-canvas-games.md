# 06 - Canvas Games: Game Loop, Physics and Collision

> Summary of practice class 06 of Web Programming. Not official material.

## What the class covers
A Flappy-Bird-style game drawn on an HTML `canvas`: a 2D drawing context, a game loop driven by `requestAnimationFrame`, movement that depends on elapsed time, simple gravity, obstacles that scroll past, rectangle collision, images as sprites, and keyboard control.

## The canvas and its context
```html
<canvas width="640" height="480"></canvas>
```
```javascript
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "lightblue";
ctx.fillRect(0, 0, canvas.width, canvas.height);
```

> **Notation.** The origin $(0, 0)$ is the top-left corner; $x$ grows to the right and $y$ grows *downwards*.

| Call | Effect |
|---|---|
| `ctx.fillStyle = c` | colour for the next fills |
| `ctx.fillRect(x, y, w, h)` | filled rectangle |
| `ctx.clearRect(x, y, w, h)` | erase an area |
| `ctx.drawImage(img, x, y, w, h)` | draw an image scaled to `w` by `h` |

> **Pitfall.** The `width`/`height` attributes set the drawing resolution. Sizing the canvas only with CSS stretches the pixels and makes everything blurry.

Unlike the DOM, a canvas keeps no objects: what you draw is just pixels. The game therefore keeps its own state and redraws the whole frame every time.

## Game state as plain objects
```javascript
const bird = { x: 30, y: 200, width: 50, height: 30, vy: 0, ay: 800 };
const columns = []; // each: { x, y, width, height }
let isEnd = false;
```
Units are written next to the numbers: positions in px, `vy` in px/s, `ay` in px/$`\text{s}^2`$.

## The game loop
> **Method.** Each frame: measure the time since the last frame, *update* the state by that time, *render* the state, and ask for the next frame unless the game is over.

```javascript
let prev = performance.now();
function loop(now) {
  const dt = (now - prev) / 1000; // seconds
  prev = now;
  update(dt);
  render();
  if (!isEnd) requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

`requestAnimationFrame` calls the function before the next screen refresh (usually about 60 times a second) and passes the current time in milliseconds.

> **Pitfall.** Moving by a fixed number of pixels per frame makes the game faster on a 120 Hz screen. Multiply every speed by `dt` so motion depends on real time.

## Simple physics
From $a = \frac{dv}{dt}$ and $v = \frac{ds}{dt}$, for one small step:

$$v \leftarrow v + a \cdot dt, \qquad y \leftarrow y + v \cdot dt$$

```javascript
bird.vy += bird.ay * dt;  // gravity speeds the fall
bird.y  += bird.vy * dt;
```
A key press sets the speed to a negative value (`bird.vy = -400`), which makes the bird jump up and then fall again under gravity.

> **Example.** With $a = 800$ px/$`\text{s}^2`$ and a jump speed of $-400$ px/s, the bird rises for $400/800 = 0.5$ s before it starts to fall.

## Obstacles
- A pair of columns has a random gap position: the top one goes from $y = 0$ to height $h$, the bottom one starts at $h + \text{GAP}$ and reaches the bottom edge.
- Every frame each column moves left: `col.x += COLUMN_VELOCITY * dt` with a negative velocity.
- When the last column has moved far enough from the right edge, add a new pair at `x = canvas.width`.
- Remove old columns (`shift()` twice) so the array does not grow forever.

## Rectangle collision
Two axis-aligned rectangles overlap unless one lies completely left, right, above or below the other.

```javascript
function collides(a, b) {
  return !(b.x > a.x + a.width || b.x + b.width < a.x ||
           b.y > a.y + a.height || b.y + b.height < a.y);
}
```

> **Rule.** Overlap = NOT(separated on the x axis OR separated on the y axis).

When the bird collides with any column, set `isEnd = true`; the loop then stops requesting frames. Leaving the canvas at the top or bottom can be treated the same way.

## Images
```javascript
const img = new Image();
img.src = "bird.png";
// later, in render:
ctx.drawImage(img, bird.x, bird.y, bird.width, bird.height);
```
Draw in back-to-front order: background, then columns, then the bird.

> **Pitfall.** Images load asynchronously. Drawing before they arrive draws nothing; for a robust start, begin the loop in the images' `load` event.

## Common mistakes
- Forgetting to clear or repaint the background, leaving a trail of old frames.
- Using `dt` in milliseconds where speeds are per second (everything moves 1000 times too fast).
- Mixing up the downward $y$ axis: jumping needs a *negative* velocity.
- Putting game rules in `render`: drawing should only read the state.

## In one minute
- `getContext("2d")` gives the drawing API: `fillRect`, `clearRect`, `drawImage`.
- A canvas has no objects; the game keeps state in JS objects and redraws each frame.
- Loop: `dt` from timestamps, `update(dt)`, `render()`, `requestAnimationFrame(loop)`.
- Speed times `dt` keeps motion independent of the frame rate.
- Gravity: add `a * dt` to the speed, `v * dt` to the position; a jump sets a negative speed.
- Rectangles collide unless separated on one axis.
- Create obstacles at the edge, move them every frame, delete them when off-screen.
