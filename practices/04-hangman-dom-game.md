# 04 - Hangman: State, Rendering and Small DOM Games

> Summary of practice class 04 of Web Programming. Not official material.

## What the class covers
Building a complete browser game (Hangman) in plain JavaScript, using one clear idea: keep the game in a few data variables, change only the data in event handlers, and redraw the page from the data with *render* functions. A tic-tac-toe board on a 3x3 matrix practises the same pattern plus event delegation.

## Structure of a small app
A clean script is split into labelled parts, in this order:

| Part | Holds |
|---|---|
| State | the data of the game: the secret word, the guessed letters |
| Business logic | pure functions computed from the state (wrong guesses, win, loss) |
| Elements | references from `document.querySelector` |
| Event listeners | read the input, *change the state*, then call render |
| Render | functions that build HTML from the state |
| Start | the first render call |

> **Idea.** Data first, page second. The page is only a picture of the state; if the state is right and render is right, the page is right.

## Imperative versus declarative updates
- *Imperative*: in the click handler, touch the element directly (`button.disabled = true`). Fast to write, but the page and the data can drift apart.
- *Declarative*: push the letter into the state and re-render all buttons, so each one is disabled exactly when its letter is in the guesses.

```javascript
function renderButtons() {
  letters.innerHTML = "abcdefghijklmnopqrstuvwxyz".split("")
    .map(ch => `<button ${guessed.includes(ch) ? "disabled" : ""}>${ch}</button>`)
    .join("");
}
```

> **Pitfall.** After re-rendering with `innerHTML`, the old button elements are gone. Listeners attached to them disappear too, which is why the click listener sits on the parent `#letters` and checks `e.target.matches("button")`.

## Game logic with array methods
Derived values are computed, not stored, so they can never be out of date.

```javascript
const wrong = () => guessed.filter(ch => !secret.includes(ch));
const isWin = () => secret.split("").every(ch => guessed.includes(ch));
const isLoss = () => wrong().length === 9;
```

> **Example.** Secret `"cat"`, guesses `["a","x","t","q"]`: `wrong()` gives `["x","q"]` (2 of 9), and `isWin()` is false because `c` is missing.

Rendering the word: one `span` per letter, showing the letter only if it was guessed; after a loss, show the missing letters with a `missing` class (red in CSS).

## A random word
`words.js` defines a big array and is loaded *before* `index.js`, so the global `words` exists. A random integer in $[a, b]$:

```javascript
const random = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const secret = words[random(0, words.length - 1)];
```

## Drawing the gallows with SVG and CSS
The picture is an inline `svg` with ten `line`/`circle` parts. CSS hides every part (`svg * { display: none }`) and shows the ones with class `show`; a `@keyframes` animation flashes the newly shown part. With $k$ wrong guesses, add `show` to the first $k$ children, for example via `svg *:nth-child(i)` or `svg.children[i]`.

> **Pitfall.** Off-by-one errors: `nth-child` counts from 1, `children[i]` from 0. Decide which index shows the first part and test with exactly one wrong guess.

## End of the game
When `isWin() || isLoss()`, hide the letter buttons (`hidden = true`), show the end box and write "You win" or "You lose" into it with a conditional expression.

## Exercise: tic-tac-toe on a matrix
- State: `matrix`, a 3x3 array of `"-"`, `"X"` or `"O"`, and a move counter. An even counter means X moves, odd means O.
- Render: build `tr`/`td` rows with `map` and `join`, storing the row index on the `tr` and the column index on the `td` as `data-id`.
- Click: a delegated handler on the table reads `this.parentElement.dataset.id` and `this.dataset.id`, fills the cell only if it is still empty, increases the counter and re-renders.
- Win test: some row is all equal; some column is all equal; or one of the two diagonals is.

```javascript
const diag = matrix.map((row, i) => row[i]);
const anti = matrix.map((row, i) => row[row.length - 1 - i]);
const wins = p => matrix.some(r => r.every(c => c === p))
  || [0, 1, 2].some(j => matrix.every(r => r[j] === p))
  || diag.every(c => c === p) || anti.every(c => c === p);
```

> **Pitfall.** `dataset` values are strings. `matrix["1"]` works because array indices are converted, but compare with `===` only after `Number(...)`.

## Common mistakes
- Storing what can be computed (for example a separate wrong-guess counter) and then forgetting to update it.
- Calling render before the state change, so the page shows the previous move.
- Forgetting to stop input after the game ends (both buttons and board clicks).
- Loading `index.js` before `words.js`: `words` is undefined.

## In one minute
- State, logic, elements, listeners, render, start: one fixed order for every small app.
- Handlers change the data; render functions rebuild the HTML from the data.
- `filter`, `every`, `includes` and `some` turn the game rules into one-line functions.
- Build lists of elements with `map(...).join("")` and `innerHTML`.
- Listen on the parent, because re-rendered children lose their own listeners.
- Show or hide parts with a CSS class or the `hidden` property; animate with `@keyframes`.
- A 2D array plus `data-*` indices on the cells is enough for a board game.
