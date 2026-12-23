# 02 - The DOM: Programming the User Interface

> Summary of lecture 02 of Web Programming. Not official material.

JavaScript has no input and output of its own. In the browser the page is the input and the output, and the program reaches it through the DOM.

## What the DOM is
> **Definition.** The Document Object Model is the browser's internal picture of the page: a tree of JavaScript objects, one for each HTML element. Its root is `document`.

Reading a property of such an object is input, writing it is output. The tree also has text nodes: even the line breaks between two tags are nodes. The tree can differ from the HTML source, because the browser corrects errors and scripts change it.

> **Method (every small UI program).** 1) Select the elements. 2) React to an event. 3) In the handler: read from the DOM, calculate, write to the DOM. Keep the calculation in its own function that knows nothing about the page.

```
const input = document.querySelector('#name');
const output = document.querySelector('#output');
const greet = name => `Hello ${name}!`;             // processing

document.querySelector('#hello').addEventListener('click', () => {
  const name = input.value;                         // read
  output.innerText = greet(name);                   // write
});
```

## Selecting elements
- `document.querySelector(css)` gives the first match or `null`.
- `document.querySelectorAll(css)` gives all matches as a NodeList.
- Both also work on an element and then search only below it.

| Selector | Meaning |
|---|---|
| `#menu`, `.important`, `button` | id, class, tag |
| `[name=email]` | attribute |
| `form > input` | direct child |
| `#menu a` | any descendant |
| `h2 + p`, `h2 ~ p` | next sibling, all later siblings |

> **Mistake.** `querySelectorAll(...).map(...)` fails, because a NodeList is not an array. It has `forEach`, and `Array.from(list)` turns it into a real array.

## Properties
> **Rule (analogy).** Most HTML attributes are properties with the same name in camelCase: `value`, `src`, `checked`, `readonly` becomes `readOnly`, `maxlength` becomes `maxLength`.

`innerHTML` is the content as HTML, `innerText` only the visible text. `hidden` and `disabled` are `true` or `false`.

Other attributes: `getAttribute`, `setAttribute`, `hasAttribute`, `removeAttribute`, `toggleAttribute`. Own data goes into `data-*` attributes and is read with `dataset`:

```
<li data-item-id="10">Milk</li>
li.dataset.itemId      // "10", always a text
```

## Creating elements
| Way | Good for |
|---|---|
| write `innerHTML` with a template text | many elements at once |
| `createElement`, then `appendChild` or `insertBefore` | one element, the rest stays untouched |

> **Example (list from an array).** `join('')` is needed, otherwise commas appear between the items.

```
ul.innerHTML = names.map(n => `<li>${n}</li>`).join('');
```

`parent.removeChild(e)` deletes, `parent.replaceChild(newE, oldE)` replaces. Inserting an element that is already on the page moves it.

> **Warning.** Text from a user must not go into `innerHTML`: tags inside it would become real elements. Use `innerText` or `textContent`.

## Moving in the tree
Children: `children`, `firstElementChild`. Parent: `parentNode`, `closest(css)` goes up to the first match. Siblings: `nextElementSibling`, `previousElementSibling`. The names without "Element" (`childNodes`, `nextSibling`) also return text nodes.

> **Example (position in a list).** `Array.from(li.parentNode.children).indexOf(li) + 1` is the place of `li` among its siblings.

## Style and class
- `elem.style.backgroundColor = 'red'` writes the inline style; CSS names become camelCase and values are texts with a unit (`'25px'`).
- `elem.style` shows only inline values. For the real values use `getComputedStyle(elem)`.
- `elem.classList` has `add`, `remove`, `contains` and `toggle(name, condition)`.

> **Tip.** Change classes, not single styles. The look stays in the CSS file, the script only says which state the element has.

## In one minute
- DOM = tree of objects, the I/O of a browser program.
- `querySelector` for one, `querySelectorAll` for many.
- Attributes are properties in camelCase; own data in `dataset`.
- Many elements: `map` and `join('')` into `innerHTML`; one element: `createElement`.
- `classList.toggle` for states, `getComputedStyle` to read real styles.
- Keep the calculation separate, so it can be tested without a page.
