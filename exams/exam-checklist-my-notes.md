# Exam Checklist: JavaScript and PHP

What to check before the exam starts, and the few JavaScript patterns that almost every task needs.

## Before you start

1. Open the exam folder in Visual Studio Code.
2. Check that the **Live Server** extension works.
3. Check that PHP is installed: run `php -v` in a terminal.
4. Test PHP once: create an `index.php`, type `!` and press Enter to get the HTML skeleton, right-click the folder, open it in the terminal and start the server:

```bash
php -S localhost:8000
```

> **Tip.** Do not run Live Server and the PHP server at the same time, it is easy to mix them up. Finish the JavaScript tasks first, then start PHP.

## JavaScript: get an element

The starter code often has this line already. If not:

```js
const taskA = document.querySelector('#taskA');
```

Then look for `id="taskA"` in the HTML. The kind of element decides how you read or write it:

| Element | Example | Use |
|---|---|---|
| with an opening and a closing tag (`div`, `p`, `h1`, `td`, `tr`) | `<p id="taskA">text</p>` | `taskA.innerHTML = ...` |
| form field | `<input type="text" id="taskA">` | `taskA.value` |

## JavaScript: get the data

If the data comes as one object, take the parts out of it first:

```js
const projects = data.projects;
const financingTexts = data.financingLocalization;
```

## JavaScript: work with an array of objects

Most tasks give an array of objects:

```js
const people = [
  { name: 'Anna', age: 14 },
  { name: 'Ben', age: 19 },
  { name: 'Cleo', age: 23 },
];
```

| Task | Code | Result |
|---|---|---|
| one property of every item | `people.map(p => p.age)` | `[14, 19, 23]` |
| all items with a condition | `people.filter(p => p.age > 15)` | Ben and Cleo |
| the first item with a condition | `people.find(p => p.age > 15)` | Ben, or `undefined` if there is none |
| is there at least one? | `people.some(p => p.age > 15)` | `true` |
| is it true for all? | `people.every(p => p.age > 15)` | `false` |
| sum | `people.reduce((sum, p) => sum + p.age, 0)` | `56` |

Show the result as a list:

```js
taskA.innerHTML = people
  .filter(p => p.age > 15)
  .map(p => `<li>${p.name}</li>`)
  .join('');
```

More examples: [javascript-cheat-sheet.js](javascript-cheat-sheet.js) and [php-cheat-sheet.php](php-cheat-sheet.php).
