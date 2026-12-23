# 03 - Event Handling and Delegation

> Summary of practice class 03 of Web Programming. Not official material.

## What the class covers
Reacting to user actions with event listeners, the event object, cancelling a browser's default behaviour, and *event delegation*: one listener on a parent element that handles events for many children, including children added later.

## Events and the event object
`el.addEventListener("click", handler)` calls `handler(event)` every time the event happens on `el` or inside it.

| Property / method | Meaning |
|---|---|
| `event.target` | the innermost element where the event happened |
| `event.currentTarget` | the element the listener is attached to |
| `event.key` | the pressed key (`"a"`, `"5"`, `"Enter"`, `"Backspace"`) for keyboard events |
| `event.preventDefault()` | cancel the default action (following a link, typing a character, submitting a form) |

> **Definition.** *Bubbling*: after an event fires on an element, it travels up through every ancestor, so a listener on a parent also sees events from its children.

## Event delegation
> **Method.** Attach one listener to a common parent. In it, find the element you care about with `event.target.closest(selector)`, check that it lies inside the parent, and run the real handler with `this` set to that element.

```javascript
function delegate(parent, type, selector, handler) {
  parent.addEventListener(type, function (event) {
    const el = event.target.closest(selector);
    if (el && parent.contains(el)) {
      handler.call(el, event);
    }
  });
}
```

`closest(sel)` walks from the element upwards and returns the first ancestor (or itself) matching `sel`, or `null`. It matters when the click lands on a child of the button, for example an icon inside it.

> **Pitfall.** In a handler written as an arrow function, `this` is not the element; use a normal `function` when you rely on `handler.call(el, ...)`.

## Exercise: block external links
Disable every link whose address is not on one allowed domain.

> **Method.** Delegate `click` events for `a` elements from `document`; in the handler, call `event.preventDefault()` when `this.href` does not contain the allowed domain.

> **Example.** Allowed domain `example.org`: a click on `https://docs.example.org/x` proceeds, a click on `https://other.net` does nothing.

## Exercise: number-only text fields
Every text input with the class `number` must ignore characters that are not digits.

> **Method.** Delegate `keydown` for `input.number` from a container; if `event.key` is not a digit and not an editing key (Backspace, Delete, arrows, Tab), call `preventDefault()` so the character never appears.

```javascript
delegate(document.body, "keydown", "input.number", function (e) {
  const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  if (!/^[0-9]$/.test(e.key) && !allowed.includes(e.key)) {
    e.preventDefault();
  }
});
```

Because the listener sits on a parent, it automatically covers number fields added to the page later.

> **Pitfall.** Blocking keys does not stop pasting text; for a complete solution also check the value in the `input` event.

## Exercise: FAQ that opens and closes
Questions are `h2` elements, each followed by its answer in a `p`. Answers start hidden; clicking a question shows or hides its own answer.

> **Method.** Delegate `click` for `h2` from the FAQ container; the answer is `this.nextElementSibling`; flip its `hidden` property (or toggle a CSS class).

```javascript
delegate(document.querySelector(".faq"), "click", "h2", function () {
  const answer = this.nextElementSibling;
  if (answer && answer.tagName === "P") answer.hidden = !answer.hidden;
});
```

## Exercise: contact cards with reveal buttons
Each contact is a `section` with a name, three hidden fields (email, address, phone) and three buttons carrying `data-toggle="email"`, `"address"` or `"phone"`. One delegated handler must:

1. log the clicked button's label and its `data-toggle` value: `this.textContent`, `this.dataset.toggle`;
2. log the contact's name: find the card with `this.closest("section")`, then its `.name` element;
3. reveal the email field of that card;
4. reveal exactly the field named in `data-toggle`: `card.querySelector("." + this.dataset.toggle).hidden = false`.

> **Note.** A custom attribute `data-foo-bar` is readable as `el.dataset.fooBar`; it is the standard place to store small values a handler needs.

> **Example.** A button `<button data-toggle="phone">Phone</button>` in the second card: `closest("section")` gives the second card, and `.phone` inside it becomes visible; the other cards are unaffected.

## Methods
- One listener on a parent plus `closest(selector)` instead of one listener per child.
- `preventDefault()` to cancel link navigation or block typed characters.
- Navigate from the clicked element: `closest` upwards, `nextElementSibling` sideways, `querySelector` downwards.
- Store per-button information in `data-*` attributes and read it through `dataset`.
- Show and hide with the `hidden` property.
