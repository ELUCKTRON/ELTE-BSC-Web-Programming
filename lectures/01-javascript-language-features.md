# 01 - JavaScript Language Features

> Summary of lecture 01 of Web Programming. Not official material.

Web pages can be static or dynamic, on the server and on the client. This lecture places JavaScript in that picture and shows the language for someone who already knows C++.

## Static and dynamic pages
| | Static | Dynamic |
|---|---|---|
| server | sends a file that already exists | a program builds the answer for each request |
| client | shows the page, runs no code | code runs in the page and changes it |

In this course JavaScript is the client part and PHP the server part. The browser asks with HTTP, a URL names the resource, HTML describes the document.

## The language in short
- **Dynamically typed:** a type belongs to the value, not to the variable. The same variable can hold a text and later a number.
- **Interpreted:** the code runs until the first error. Then this `<script>` block stops, but the rest of the page still loads.
- There is no `main`. Code runs from top to bottom. The standard is called ECMAScript; ES6 (2015) brought most of the modern features.
- Put `<script src="app.js"></script>` at the end of `<body>`, so the elements exist when the code runs.

> **Rule (variables).** Use `const` by default and `let` if the value changes. Without a keyword the variable becomes global, which should never happen.

> **Rule (comparison).** `===` compares value and type, `==` converts first. `12 == '12'` is true, `12 === '12'` is false. Use `===`.

Simple types: `boolean`, `number`, `string`, plus `null` and `undefined` (no value given yet). Text between backticks (the third kind of quote) can contain expressions in the form `${name}`.

## Functions
A function is a value: it can be stored in a variable or given to another function.

```
function add(a, b = 1) { return a + b; }   // declaration, default value
const mul = (a, b) => a * b;               // arrow function
add(4);        // 5
add();         // NaN: a is undefined
```

> **Example (function as a parameter).** One counter for every condition:

```
function count(text, test) {
  let n = 0;
  for (const c of text) if (test(c)) n++;
  return n;
}
count('banana', c => c === 'a');   // 3
```

## Arrays
| Task | Method |
|---|---|
| add or remove at the end | `push(e)`, `pop()` |
| add or remove at the start | `unshift(e)`, `shift()` |
| remove $k$ elements from index $i$ | `splice(i, k)` |
| search a value | `indexOf(e)`, `includes(e)` |
| join to a text | `join(', ')` |

The patterns of algorithms are ready-made methods:

| Pattern | Method |
|---|---|
| decision (exists, all) | `some`, `every` |
| search | `find`, `findIndex` |
| copy with a function | `map` |
| multiple item selection | `filter` |
| summation | `reduce` |

> **Example.** Names of the students with grade 5, and the sum of all grades:

```
const best = results.filter(s => s.grade === 5).map(s => s.name);
const sum = results.reduce((s, e) => s + e.grade, 0);
```

## Objects
An object is a collection of key-value pairs, used as a record. A function inside an object is a method and reaches the other fields with `this`.

```
const box = {
  _size: 4,
  get size() { return this._size; },
  set size(v) { this._size = v; },
  double() { this._size *= 2; }
};
box.size = 5; box.double(); box.size;   // 10
for (const key in box) console.log(key);
```
`obj.key` and `obj['key']` are the same; the second form also takes a computed name. `delete obj.key` removes a field. An array of objects models a table of records.

## References and copies
> **Rule.** Arrays and objects are reference types. `const b = a` does not copy, both names point to the same data. `const` protects only the name, the content can still change.

```
const a = [1, 2, 3];
const b = a;        b[0] = 9;   // a[0] is 9 too
const c = [...a];   c[1] = 7;   // a stays the same
```
`slice()`, `[...a]` and `{...o}` make a shallow copy: inner arrays and objects are still shared.

Destructuring takes values out in one step: `const [x, y = 0, ...rest] = list;`, `const {name, age: years} = person;`. Swap: `[p, q] = [q, p]`.

## Classes
```
class Rectangle {
  color = 'red';                       // public field
  constructor(w, h) { this.w = w; this.h = h; }
  get area() { return this.w * this.h; }
}
new Rectangle(3, 4).area;   // 12
```

## Common mistakes
> **Mistake.** Forgetting `this` in a getter or method: `return _size;` looks for a variable `_size` and fails.

> **Mistake.** Using `for..in` on an array. It gives the indexes as text; `for..of` gives the elements.

> **Pitfall.** `list[100] = 'x'` on a short array makes the length 101, with empty places in between.

## In one minute
- Types belong to values; `const` and `let`; always `===`.
- Functions are values, arrow functions are the short form.
- `filter`, `map`, `reduce`, `some`, `every`, `find` replace most loops.
- Objects are records with methods; `this` is the object.
- Assigning an array or object copies only the reference.
- `console.assert(add(3, 2) === 5)` is the simplest test.
