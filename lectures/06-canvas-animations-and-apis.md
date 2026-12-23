# 06 - Canvas, Animations and Browser APIs

> Summary of lecture 06 of Web Programming. Not official material.

A canvas is an empty picture that a script paints on. Painted again and again with changed data, it becomes an animation or a game.

## Drawing
```
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
```
The origin is the top left corner, $x$ grows to the right and $y$ **down**. The canvas keeps only pixels: it does not know what a circle is after drawing it. SVG is the opposite, there every shape is an element with its own events.

| Task | Calls |
|---|---|
| rectangle | `fillRect(x, y, w, h)`, `strokeRect`, `clearRect` |
| text | `fillText(text, x, y)` |
| picture | `drawImage(img, x, y, w, h)` |
| part of a picture | `drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)` |
| own shape | `beginPath`, `moveTo`, `lineTo`, `arc`, then `stroke` or `fill` |

Settings such as `fillStyle`, `strokeStyle`, `lineWidth` and `globalAlpha` stay until they are changed.

> **Example (circle).** Centre (200, 50), radius 30; the angles are in radians:

```
ctx.beginPath();
ctx.arc(200, 50, 30, 0, 2 * Math.PI);
ctx.fill();
```

> **Mistake.** Without `beginPath()` the old path is still there and is drawn again.

> **Mistake.** Drawing a picture before it is loaded shows nothing. Draw in its `load` event.

### Transformations
`translate`, `rotate` and `scale` change the coordinate system, not the things already drawn. `save()` stores the state, `restore()` brings it back.

> **Method (rotate around the centre of an object).** `save()`, `translate` to the centre, `rotate(angle)`, draw with the centre at (0, 0), `restore()`.

## The animation loop
> **Rule.** Keep two parts apart: `update` changes the data, `render` clears the canvas and draws the data.

```
let last = performance.now();
function next(now = performance.now()) {
  const dt = (now - last) / 1000;     // seconds since the last frame
  last = now;
  update(dt);
  render();
  requestAnimationFrame(next);
}
next();
```
`requestAnimationFrame` calls the function before the next repaint. It fits the screen and pauses in a hidden tab, which `setInterval` does not do.

> **Formula (movement by time).** $\Delta s = v \cdot \Delta t$ and $\Delta v = a \cdot \Delta t$. The speed is then the same on a fast and a slow computer.

> **Example.** A box with $v = 200$ pixels per second and a frame of 0.016 s moves $200 \cdot 0.016 = 3.2$ pixels in this frame.

> **Example (bouncing).** If the box passes the right wall, put it back inside and turn the speed around:

```
if (box.x + box.w > canvas.width) {
  box.x = 2 * (canvas.width - box.w) - box.x;
  box.vx *= -1;
}
```

### Sprites
A sprite sheet is one picture with all phases of a movement. Collect the elapsed time; when it passes the time of one frame, go on with `frame = (frame + 1) % count`. With $c$ pictures in a row, the source position is $sx = (frame \bmod c) \cdot w$ and $sy = \lfloor frame / c \rfloor \cdot h$.

### Games
A game is an animation whose data is also changed by key and mouse events. A class for each kind of object with its own `update(dt)` and `draw(ctx)` keeps the code short.

## Browser APIs
> **Definition.** `window` is the browser tab. It is also the global object: functions declared in a normal script are its properties.

| API | Use |
|---|---|
| `location` | parts of the URL: `hostname`, `pathname`, `search`, `hash`; `reload()` |
| `URLSearchParams` | read and write the values after the `?` |
| `history` | `back()`, `pushState` changes the URL without loading; event `popstate` |
| `postMessage` | messages between windows and iframes |
| Worker | a second thread; only messages, no DOM |
| `<audio>`, `<video>` | `play()`, `pause()`, events; a video can be drawn on a canvas |
| `navigator.mediaDevices` | camera and microphone, after the user agrees |
| Geolocation, File, Fullscreen | position, local files, full screen |

> **Example.** For `page.html?name=Ada`, `new URLSearchParams(location.search).get('name')` is `'Ada'`.

> **Rule (same origin).** A script can look into another window or iframe only if protocol, host and port are the same. Otherwise use `postMessage`, and the receiver must check `event.origin`.

**Drag and drop:** set `draggable="true"`, store the data in `dragstart` with `event.dataTransfer.setData`, call `preventDefault()` in `dragover` (otherwise dropping is not allowed), read the data in `drop`.

## In one minute
- `getContext('2d')`; $y$ grows down; only pixels are kept.
- Path: `beginPath`, shape, `stroke` or `fill`.
- Loop: `update(dt)`, `render()`, `requestAnimationFrame`.
- Movement depends on time, not on the number of frames.
- `save` and `restore` around each transformation.
- `window` holds the APIs: location, history, storage, messages, workers.
