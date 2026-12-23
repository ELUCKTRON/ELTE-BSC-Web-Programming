# 02 - Loops, Tables and DOM Output

> Summary of practice class 02 of Web Programming. Not official material.

## What the class covers
Generating HTML from loops (a multiplication table), collecting information from existing elements (all link addresses), moving values between input fields, and changing CSS from JavaScript using range sliders.

## Building HTML from data
There are two ways to put generated content on a page:

- **As a string:** build the markup in a variable and assign it once with `el.innerHTML = html`.
- **As elements:** `document.createElement("td")`, set its `textContent`, attach it with `appendChild`.

> **Tip.** Assigning `innerHTML` once at the end is faster and simpler than adding to it inside a loop, because every assignment makes the browser re-parse the content.

> **Pitfall.** `innerHTML` interprets text as HTML. Use it only for markup you build yourself; for text that came from a user, use `textContent`.

## Exercise: an N by N multiplication table
Read N from an input, then fill a `<table>` so that the cell in row $i$, column $j$ holds $i \cdot j$.

> **Method.** Two nested loops: the outer one makes one `<tr>` per row, the inner one adds one `<td>` per column, and each row is closed with `</tr>` *inside* the outer loop.

```javascript
function makeTable() {
  const n = parseInt(document.querySelector("#size").value);
  let html = "";
  for (let i = 1; i <= n; i++) {
    html += "<tr>";
    for (let j = 1; j <= n; j++) {
      html += `<td>${i * j}</td>`;
    }
    html += "</tr>";
  }
  document.querySelector("#table").innerHTML = html;
}
```

> **Example.** N = 3 gives rows `1 2 3`, `2 4 6`, `3 6 9`.

> **Pitfall.** Closing `</tr>` only once after the loops produces invalid markup; browsers may repair it, but the structure is not what you meant.

## Exercise: list every link address on page load
Code placed directly in the script (not in a function) runs as soon as the page loads.

> **Method.** Select the links, turn the collection into a real array, `map` each link to an `<li>` with its `href`, and `join("")` the pieces before writing them out.

```javascript
const links = Array.from(document.querySelectorAll("#links a"));
document.querySelector("#out").innerHTML =
  links.map(a => `<li>${a.href}</li>`).join("");
```

> **Pitfall.** `children` and `querySelectorAll` return collections that have no `map`; convert with `Array.from(...)` or spread `[...]`. Also, assigning an array to `innerHTML` without `join("")` inserts commas between the items.

## Exercise: copy between two input fields
Two text fields and a button. On click, the field with the longer (trimmed) text overwrites the other one.

> **Method.** Read both `value`s, `trim()` them, compare their `length`, assign the longer value to the other field's `value`.

> **Example.** Field A holds `" hi "`, field B holds `"hello"`: trimmed lengths are 2 and 5, so A becomes `"hello"`.

## Exercise: background colour from three sliders
Three `<input type="range">` sliders give hue (0-360), saturation (0-100) and lightness (0-100). A button builds a CSS colour string, shows it in a read-only field and applies it as the page background.

> **Definition.** `hsl(h, s%, l%)` describes a colour by its hue angle on the colour wheel, its saturation and its lightness. `hsl(0, 100%, 50%)` is pure red, `hsl(120, 100%, 50%)` pure green.

```javascript
function applyColor() {
  const h = document.querySelector("#hue").value;
  const s = document.querySelector("#sat").value;
  const l = document.querySelector("#light").value;
  const color = `hsl(${h}, ${s}%, ${l}%)`;
  document.querySelector("#code").value = color;
  document.body.style.backgroundColor = color;
}
```

CSS property names with a hyphen are written in camelCase on `style`: `background-color` becomes `backgroundColor`.

> **Tip.** Listening to the sliders' `input` event instead of a button click updates the colour live while dragging.

## Methods
- Nested loops produce table rows and cells; close each row inside the outer loop.
- Build one HTML string, then assign `innerHTML` once.
- Convert DOM collections with `Array.from` before using `map`, and `join("")` the result.
- Read and write form fields through `value`; clean text with `trim()`.
- Build CSS values with template literals and set them via `element.style`.
