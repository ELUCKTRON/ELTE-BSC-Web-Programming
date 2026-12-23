# 07 - Asynchronous Programming, AJAX, this and Exceptions

> Summary of lecture 07 of Web Programming. Not official material.

JavaScript has one thread. If it waited for the network, the page would freeze. So long operations are started now and their result is handled later.

## Synchronous and asynchronous
> **Definition.** In synchronous code the next step waits for the end of the step before. An asynchronous operation is only started; the program goes on, and a function runs when the result is ready.

```
console.log('first');
setTimeout(() => console.log('second'), 0);
console.log('third');
```
Output: `first`, `third`, `second`. Even with 0 ms the callback waits.

> **Definition (event loop).** Finished timers, clicks and answers wait in a queue. The browser takes the next one only when the running code has ended.

A callback is any function given as a parameter. `map` calls it at once, `setTimeout` later: the API decides, not the callback.

## Promises
Callbacks inside callbacks inside callbacks become unreadable. A promise makes a flat chain from them.

> **Definition.** A promise stands for a future value. It is *pending*, and then either *fulfilled* with a value or *rejected* with an error.

```
const delay = ms => new Promise(resolve => setTimeout(() => resolve(ms), ms));

delay(1000)
  .then(ms => delay(500))      // the chain waits for this promise
  .then(ms => ms * 2)          // a normal value goes on directly
  .then(x => console.log(x))   // 1000
  .catch(err => console.log('failed'));
```

> **Mistake.** Forgetting `return` in a `then` with curly brackets. The next `then` runs at once and gets `undefined`.

### async and await
The same with the look of normal code. `await` pauses only this function, not the page.

```
async function run() {
  try {
    await delay(500);
    const ms = await delay(800);
    console.log(ms);
  } catch (err) { console.log('failed'); }
}
```
An `async` function always returns a promise. Two independent operations run at the same time with `await Promise.all([a(), b()])`.

## JSON
A text format for data, based on the literals of JavaScript. `JSON.stringify(data)` makes a text, `JSON.parse(text)` reads it. Keys need double quotes; functions and comments are not allowed.

## AJAX
> **Definition.** AJAX means that a script asks the server in the background and changes only a part of the page. The page is not loaded again and stays usable.

```
async function showPoster(title) {
  const url = `https://api.example.com/?t=${encodeURIComponent(title)}`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const movie = await response.json();
    img.src = movie.poster;
  } catch (err) { message.innerText = err.message; }
}
```

> **Pitfall.** `fetch` is rejected only if there is no answer at all. A 404 or 500 is an answer, so test `response.ok`. Reading the body (`json()`, `text()`) is asynchronous too and needs its own `await`.

The older tool is `XMLHttpRequest`: create it, register `load` and `error`, set `responseType = 'json'`, `open('GET', url)`, `send()`. It is still useful for its `progress` event. Its synchronous mode freezes the page and should not be used.

The Network tab of the developer tools shows each request and its answer.

## The meaning of this
> **Rule.** `this` depends on how a function is **called**, not on where it is written.

| Call | `this` |
|---|---|
| `obj.method()` | `obj` |
| `method()` | `window`, in strict mode `undefined` |
| `new Thing()` | the new object |
| event handler (normal function) | the element with the handler |
| arrow function | the same `this` as outside |

> **Mistake.** Giving away a method loses its object: in `button.addEventListener('click', this.onClick)` the handler sees the button as `this`. Two repairs:

```
button.addEventListener('click', this.onClick.bind(this));
button.addEventListener('click', e => this.onClick(e));
```
`f.call(obj, a, b)` calls at once with a chosen `this`, `f.apply(obj, [a, b])` takes the parameters as an array, `f.bind(obj)` makes a new function for later.

## Exceptions
```
class DivisionByZeroError extends Error {}

function divide(a, b) {
  if (b === 0) throw new DivisionByZeroError('Division by zero');
  return a / b;
}
try { divide(1, 0); }
catch (e) { console.log(e.message); }
finally { console.log('always runs'); }
```
Built-in kinds: `TypeError` (for example a property of `undefined`), `ReferenceError` (unknown name), `SyntaxError`, `RangeError`. An error object has `name` and `message`.

> **Pitfall.** `try` around `setTimeout(...)` does not catch errors of the callback, because it runs after the `try` is over. With `await` it works.

## In one minute
- One thread; callbacks wait until the running code ends.
- Promise: pending, fulfilled, rejected; `then`, `catch`.
- `async`/`await` with `try`/`catch` is the readable form.
- `fetch`, check `ok`, then `await response.json()`.
- `this` comes from the call; arrow functions keep the outer one.
- Throw `Error` objects, not plain texts.
