# 05 - Timers, Storage, Forms and Built-in Objects

> Summary of lecture 05 of Web Programming. Not official material.

This lecture collects the tools a page needs around its main logic: doing things later, remembering data, checking forms, and the built-in objects of the language.

## Timers
| Call | Effect | Stop |
|---|---|---|
| `id = setTimeout(fn, ms)` | runs `fn` once after `ms` | `clearTimeout(id)` |
| `id = setInterval(fn, ms)` | runs `fn` every `ms` | `clearInterval(id)` |

The time is a minimum: `fn` waits until the running code is finished.

> **Pitfall.** A second click on "Start" creates a second interval and the first id is lost. Clear the old one before starting a new one.

> **Example (loop with a pause).** A `for` loop cannot wait. Each step must start the next one:

```
function step(i = 0) {
  if (i >= 5) return;
  console.log(i);
  setTimeout(() => step(i + 1), 1000);
}
step();
```
In the same way a long calculation can be cut into pieces, so the page does not freeze.

## Storing data in the browser
`localStorage` keeps key-value pairs even after the browser is closed; `sessionStorage` only until the tab is closed.

> **Rule.** Only texts can be stored. Arrays and objects are converted with JSON.

```
localStorage.setItem('todos', JSON.stringify(todos));
const todos = JSON.parse(localStorage.getItem('todos') ?? '[]');
```
A missing key gives `null`, so a default is needed. The user can read and change this data, so it is no place for secrets.

## Forms
| Event | When |
|---|---|
| `input` | on each change of the value |
| `change` | when the changed field is left, or a choice is made |
| `focus`, `blur` | field entered, field left |
| `submit` | on the **form**, before sending; can be stopped |

- `form.elements['fruit'].value` gives the chosen value of a radio group.
- `valueAsNumber` and `valueAsDate` save the conversion; `value` is always a text.
- A `<select>` has `value`, `selectedIndex` and `selectedOptions`; the last one is needed for multiple choice.

### Validation
HTML does the simple checks: `required`, `min`, `max`, `minlength`, `maxlength`, `pattern`, `type="email"`. CSS shows the state with `:valid` and `:invalid`. JavaScript adds its own rules:

| Tool | Purpose |
|---|---|
| `validity` | which check failed, for example `patternMismatch` |
| `validationMessage` | text of the error |
| `setCustomValidity(text)` | own error; an empty text means "valid" |
| `checkValidity()` | test only |
| `reportValidity()` | test and show the message |

> **Example (start before end).** Two time fields depend on each other, which HTML cannot check. Times like `08:30` have a fixed length, so comparing them as texts is correct.

```
form.addEventListener('input', () => {
  from.setCustomValidity(from.value <= to.value ? '' : 'Start must be before end');
});
```

> **Mistake.** Setting a custom error and never clearing it. The field stays invalid until `setCustomValidity('')` is called.

`<form novalidate>` switches off the browser's own bubbles, if the page shows its own messages.

> **Warning.** Client-side checks are only comfort. The server must check everything again.

## Images and tables
- Preload: create an `img` in memory and set its `src`. When it is needed, the picture is already in the cache.
- Table: `table.rows[y].cells[x]` is a cell; `td.cellIndex` and `tr.sectionRowIndex` give its position after a click.

## Built-in objects
> **Rule (number tests).** `Number.isNaN(x)` finds NaN, because `NaN === NaN` is false. `typeof null` is `'object'` and arrays are also `'object'`; test arrays with `Array.isArray`.

| Object | Useful parts |
|---|---|
| Number | `parseInt('5 kg', 10)` is 5, `(3.14159).toFixed(2)` is the text `'3.14'` |
| Math | `floor`, `ceil`, `round`, `trunc`, `random`; angles are in radians |
| String | `split`, `trim`, `slice`, `startsWith`, `padStart`, `replace` |
| Date | `new Date(2025, 0, 31)` is 31 January, months start at 0; the difference of two dates is in ms |
| BigInt | `42n`, whole numbers of any size |
| Map | keys of any type, `set`, `get`, `has`, `size` |
| Set | each value once: `[...new Set(list)]` removes duplicates |

> **Formula (random integer).** From $a$ to $b$, both included: `Math.floor(Math.random() * (b - a + 1)) + a`.

> **Pitfall.** `sort()` without a function compares texts: `[10, 9, 1].sort()` gives `[1, 10, 9]`. For numbers write `sort((x, y) => x - y)`.

### Regular expressions
`/pattern/flags`, with `g` for all matches and `i` to ignore case. `^` start, `$` end, `\d` digit, `\w` letter, digit or `_`, `+` one or more.

```
/^[A-Z]{3}-\d{3}$/.test('ABC-123')              // true
'7 cats, 2 dogs'.match(/\d+/g)                  // ['7', '2']
'Ada Lovelace'.replace(/(\w+) (\w+)/, '$2, $1') // 'Lovelace, Ada'
```
A value inside a URL must be encoded with `encodeURIComponent`.

## In one minute
- `setTimeout` once, `setInterval` again and again; keep the id.
- `localStorage` stores texts; use JSON for the rest.
- `submit` belongs to the form; `input` fires at each change.
- HTML checks first, `setCustomValidity` for own rules, server checks again.
- Months start at 0, `sort` compares texts, NaN is never equal to itself.
