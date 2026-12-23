# 01 - JavaScript Basics and the DOM

> Summary of practice class 01 of Web Programming. Not official material.

## What the class covers
Solving small data problems on arrays with JavaScript's array methods, and connecting the code to a web page: reading an input field, reacting to a button or the Enter key, and writing results back into the page.

## Connecting a script to a page
The script is loaded at the end of `<body>` with `<script src="index.js"></script>`, so the elements already exist when it runs.

| Task | Code |
|---|---|
| find an element | `document.getElementById("id")`, `document.querySelector("#id")` |
| read an input | `el.value` (always a string) |
| write plain text | `el.innerText = ...` or `el.textContent = ...` |
| write HTML | `el.innerHTML = "<li>...</li>"` |
| react to a click | `onclick="f()"` in HTML, or `el.addEventListener("click", f)` |
| react to Enter | listen for `"keydown"` and check `event.key === "Enter"` |

> **Pitfall.** `input.value` is text. `"2" + 3` is `"23"`; convert first with `Number()`, `parseInt()` or `parseFloat()`.

> **Pitfall.** Assign with `let` or `const`. Writing `x = 5` without them silently creates a global variable.

## The array toolbox
> **Definition.** These methods take a callback `x => ...` and run it for each element. `map`, `filter` return new arrays; the original is unchanged.

| Method | Returns |
|---|---|
| `map(f)` | array of `f(x)` for every element |
| `filter(p)` | elements where `p(x)` is true |
| `find(p)` / `findIndex(p)` | first matching element / its index (`undefined` / `-1` if none) |
| `some(p)` / `every(p)` | true if at least one / all elements match |
| `reduce(f, start)` | one value built up step by step |
| `Math.max(...arr)` / `Math.min(...arr)` | largest / smallest (spread the array into arguments) |

> **Example.** `const a = [4, -1, 7, 0]`: `a.map(x => x * x)` is `[16, 1, 49, 0]`, `a.filter(x => x > 0)` is `[4, 7]`, `a.find(x => x < 0)` is `-1`, `a.some(x => x > 5)` is `true`, `Math.min(...a)` is `-1`.

Without spreading, a minimum can also be found with a loop that starts from `Infinity` and keeps the smaller value.

## Exercise group A: numbers, a matrix and a list of records
- **Square every number:** `map(x => x * x)`.
- **Smallest element:** `Math.min(...numbers)`.
- **Index of the first all-zero row of a matrix:** combine `findIndex` on the rows with `every` inside each row; `findIndex` already gives `-1` when there is no such row.
- **Ids of records matching two conditions** (year after 2010 and type "movie"): `filter` with both conditions joined by `&&`, then `map` to the id field.

> **Example.** `[[1,2],[0,0],[0,3]].findIndex(r => r.every(v => v === 0))` is `1`.

> **Pitfall.** A year stored as the string `"2012"` compared with `2010` works because `>` converts it to a number, but `===` would not; convert explicitly to be safe: `Number(r.Year) > 2010`.

## Exercise group B: a list of temperatures
The page has an input and an "add" button that push numbers into an array and display it; a second button prints the answers. The questions and the matching method:

| Question | Method |
|---|---|
| which values are at or below freezing | `filter(t => t <= 0)` |
| attach a unit to every value | `map(t => t + "C")` |
| highest value | `Math.max(...temps)` |
| how many values below 20 | `filter(t => t < 20).length` |
| is any value above 40 | `some(t => t > 40)` |
| is each value positive | `map(t => t > 0)` |
| first value at least 10 higher than the one before | `find((t, i, arr) => i > 0 && t - arr[i - 1] >= 10)` |

> **Example.** For `[3, 5, 18, 20]` the last question gives `18` ($18 - 5 = 13 \ge 10$).

## Exercise group C: negatives, evens, primes and the GCD
- **First negative number:** `find(x => x < 0)`.
- **Count even numbers:** `filter(x => x % 2 === 0).length`.
- **Primes:** write `isPrime(n)` (false below 2, otherwise test divisors from 2 while `d * d <= n`) and use `filter(isPrime)`.
- **Greatest common divisor:** Euclid's algorithm.

> **Rule (Euclid).** $\gcd(a, b) = \gcd(b, a \bmod b)$ and $\gcd(a, 0) = a$.

> **Example.** $\gcd(84, 36)$: $84 \bmod 36 = 12$, then $36 \bmod 12 = 0$, so the result is 12.

```javascript
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
const a = parseInt(document.querySelector("#n1").value);
const b = parseInt(document.querySelector("#n2").value);
document.querySelector("#result").value = gcd(a, b);
```

## Methods
- Read inputs with `.value`, convert with `parseInt`/`parseFloat`, write results with `innerText`/`innerHTML`.
- Pick the array method by the question: transform (`map`), select (`filter`), first match (`find`), yes/no (`some`/`every`), extreme (`Math.max/min` with spread).
- Nest `every` inside `findIndex` for "first row where all items ...".
- Use the index and array arguments of the callback to compare neighbours.
- GCD by repeated remainders.
