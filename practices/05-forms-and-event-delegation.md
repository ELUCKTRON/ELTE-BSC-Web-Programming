# 05 - Forms, Mouse Events and Saving to localStorage

> Summary of practice class 05 of Web Programming. Not official material.

## What the class covers
A pixel-art editor built in one page: number inputs that are validated live, a grid of table cells you paint by dragging the mouse, a colour palette, saving drawings to `localStorage`, loading them back for editing, and exporting the picture as PNG or JPEG through a hidden `canvas`.

## Live form validation with one listener
The `input` event fires on every change of a field and bubbles, so one listener on the container of all fields is enough. Each field says what it is in a `data-type` attribute; a validator checks the value against limits kept in one rules object.

```javascript
const limits = { height: [5, 100], width: [5, 100] };
fields.addEventListener("input", () => {
  const ok = [hInput, wInput].every(el => {
    const [min, max] = limits[el.dataset.type];
    const v = Number(el.value);
    return v >= min && v <= max;
  });
  status.textContent = ok ? "Valid" : "size must be 5..100";
  createBtn.disabled = !ok;
});
```

> **Pitfall.** `input.value` is always a string. `"9" > "10"` is true as a string comparison; convert with `Number()` or `parseInt()` before comparing.

> **Note.** `type="number"` and `min`/`max` attributes only help the user; the script must still check the value, because a user can type anything or remove the attribute.

## The grid as data
The drawing is a 2D array of colour strings, rendered to `tr`/`td` with `map` and `join`. Creating an empty grid:

```javascript
const makeGrid = (rows, cols) =>
  Array.from({ length: rows }, () => Array(cols).fill("gray"));
```

> **Pitfall.** `Array(rows).fill(Array(cols).fill("gray"))` puts the *same* row object in every position, so painting one cell paints the whole column. Use `Array.from` with a function so each row is new.

From a clicked cell back to indices: `td.cellIndex` is the column, `td.parentNode.sectionRowIndex` is the row.

## Painting by dragging
| Event | Use in the editor |
|---|---|
| `mousedown` | start painting; `event.button` is 0 for left, 2 for right |
| `mouseover` | while the button is held, paint every cell the pointer enters |
| `mouseup`, `mouseleave` | stop painting |
| `contextmenu` | call `preventDefault()` so right-click erases instead of opening the menu |

> **Method.** On `mousedown`, paint the cell and *add* a `mouseover` listener on the grid; on `mouseup` or `mouseleave`, *remove* it again with `removeEventListener` and the same function reference.

Updating only the touched cell (`grid.rows[i].cells[j].style.backgroundColor = ...`) is cheaper than re-rendering the whole table on every mouse move.

## Palette and colour input
`<input type="color">` gives a `#rrggbb` string in its `change` event. Palette swatches are `div`s with a `data-id` index: a left click stores the current colour into the swatch, a right click picks the swatch's colour as the current one. Both are handled by one delegated listener that looks at `event.button`.

## Saving to localStorage
`localStorage` keeps strings per site across page reloads. Objects and arrays must go through JSON.

```javascript
const load = () => JSON.parse(localStorage.getItem("arts") ?? "[]");
const save = arts => localStorage.setItem("arts", JSON.stringify(arts));
```

- Save: load the list, `push` the new drawing `{ grid, palette }`, save the list.
- Delete: `splice(index, 1)` then save.
- Edit: load drawing `index` and initialise the editor with its grid and palette.
- A limit (for example at most 20 drawings) is checked before saving, with a message to the user.

> **Pitfall.** JSON keeps only data. Objects come back as plain objects, not as instances of your class, so re-create them (`new PixelArt(o.grid, o.palette)`) if you need methods.

## Exporting through a canvas
Draw each cell with `fillRect` on a hidden `canvas`, then turn it into an image URL and click a temporary link.

```javascript
ctx.fillStyle = grid[i][j];
ctx.fillRect(j * size, i * size, size, size);
const a = document.createElement("a");
a.href = canvas.toDataURL("image/png");
a.download = "art.png";
a.click();
```

For PNG, unpainted cells can be skipped so they stay transparent; JPEG has no transparency.

## Common mistakes
- Adding the same listener again each time a new drawing is created, so one click runs the handler several times.
- Removing a listener with a new arrow function: it is a different function, so nothing is removed.
- Comparing input values as strings.
- Saving the live `grid` array and then changing it: re-load or copy it before editing.

## In one minute
- One `input` listener on the container validates all fields; `data-*` says which rule applies.
- Convert input values to numbers before comparing.
- The picture is a 2D array; the table is rendered from it.
- `mousedown` adds a `mouseover` painter, `mouseup`/`mouseleave` removes it; `event.button` tells left from right.
- `contextmenu` plus `preventDefault()` frees the right button.
- `localStorage` stores strings: use `JSON.stringify` and `JSON.parse`.
- `canvas.toDataURL` plus a link with `download` saves the drawing as an image.
