# 04 - Code Organization and Application Design

> Summary of lecture 04 of Web Programming. Not official material.

Small scripts can live in one file with global variables. An application needs a plan: where the data is, who may change it, and how the page follows the data.

## Files and modules
| | Normal scripts | Modules |
|---|---|---|
| load | several `<script>` tags, order matters | one `<script type="module" src="index.js">` |
| dependencies | by hand | each file imports what it needs |
| top-level names | shared by all files | private until exported |

```
// math.js
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add as plus } from './math.js';
import * as MathTools from './math.js';
```

- A file can have many named exports but only one default export.
- Modules always run in strict mode.
- They do not load from `file://`. Start a small local server (`npx serve`, or Live Server in VS Code).

> **Mistake.** `export default const add = ...` is a syntax error. Export an expression, a function or a class as default.

## Encapsulation
The question is always: who can change the state?

| Way | State is |
|---|---|
| global variables | open to everyone |
| object with fields and methods | grouped, still open |
| class | grouped, many instances possible |
| function that returns methods (closure) | hidden |
| module with non-exported variables | hidden |
| module that exports a class | the usual choice for larger programs |

> **Example (closure).** Nobody can reach `n` from outside, only through the two functions:

```
const counter = (function () {
  let n = 0;
  return { increase() { n++; }, value() { return n; } };
})();
counter.increase();
counter.value();   // 1
```

## Where should the data be?
> **Rule (separation of data and view).** Keep the data in JavaScript arrays and objects. The page only shows it.

If the list items on the page are the only place of the data, the program must read and cut texts out of the DOM again and again. That is slow and breaks as soon as the text changes. An `id` in a `data-*` attribute is fine: it links an element to its record.

## From data to page
> **Definition (declarative).** The page is a function of the data: $UI = f(data)$. After each change the HTML is made again from the data.

> **Definition (imperative).** The code changes exactly the elements that are affected: create one, remove one, switch a class.

```
const render = list => list.map(t => `<li>${t}</li>`).join('');

function onAdd() {
  todos.push(input.value);            // change the data
  ul.innerHTML = render(todos);       // declarative output
}
```

| | Declarative | Imperative |
|---|---|---|
| code | short, page and data always agree | more code, easy to forget a case |
| existing elements | are thrown away | stay |
| use for | lists, tables, results | inputs with focus, animations, videos |

Both can be mixed. In a memory game the table is made once declaratively, and turning a card only switches a class, so the CSS animation can run.

## Steps for an application
> **Method.** 1) Draw the page and write its static HTML and CSS. 2) Decide the state: which data describes the situation completely? 3) Write functions that change the state, without any DOM. 4) Write HTML generators. 5) Write event handlers: read, call a state function, show.

> **Example (number guessing).** State: the secret number, the list of guesses, whether the game is over. State function:

```
function guess(n) {
  guesses.push(n);
  isOver = n === secret;
}
```
The handler reads `parseInt(input.value)`, calls `guess`, writes the list again with `map` (each guess with "bigger" or "smaller") and sets `button.disabled = isOver`.

> **Example (file structure of a game).** `game.js` holds a class with the state and the rules, `render.js` writes to the page, `helper.js` has small functions such as "which row and column was clicked", and `index.js` connects the events. The rules can then be tested without a browser.

## Common mistakes
> **Mistake.** The same information in two places, for example a counter variable and the number of `<li>` elements. Sooner or later they differ. Calculate one from the other.

> **Pitfall.** After writing `innerHTML`, old references point to removed elements and their handlers are gone. Select again, or use delegation on the parent.

> **Pitfall.** Shuffling with `sort(() => Math.random() - 0.5)` is short but not fair. Swapping each element with a random earlier one (Fisher-Yates) is.

## In one minute
- Modules: `export`, `import`, own scope, need a server.
- Hide the state in a class, a closure or a module.
- The data is in JavaScript, the page shows it.
- Declarative by default, imperative where elements must survive.
- Handler = read, change state, show.
