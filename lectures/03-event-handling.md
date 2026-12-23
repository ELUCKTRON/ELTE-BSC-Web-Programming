# 03 - Event Handling

> Summary of lecture 03 of Web Programming. Not official material.

An interactive program waits. When the user does something, an event happens and a small function runs: read, process, write.

## Registering a handler
```
button.addEventListener('click', onClick);
button.removeEventListener('click', onClick);
```
- Give the function itself, not its call: `onClick`, not `onClick()`.
- One event can have several handlers, and one handler can serve several elements.
- An anonymous function cannot be removed later. With `{ once: true }` a handler removes itself after the first event.

Frequent events: `click`, `mousemove`, `mousedown`, `input` (value changes), `keydown`, `keyup`, `submit`, `scroll`.

## The event object
The handler gets it as its first parameter.

| Property | Meaning |
|---|---|
| `type`, `target` | kind of event, element where it started |
| `clientX`, `clientY` | mouse position in the window |
| `offsetX`, `offsetY` | mouse position inside the element |
| `key`, `code` | character, physical key |
| `shiftKey`, `ctrlKey`, `altKey` | was this key held down? |

> **Rule.** `event.preventDefault()` stops the browser's own action: following a link, sending a form, typing a character.

## Bubbling
> **Definition.** An event goes down from the document to the source element (capture phase) and then up again through all parents (bubbling phase). Normal handlers run on the way up.

Two elements matter in a handler:
- `event.target`: the source, the deepest element that was hit.
- `this`: the element where the handler was registered (only in a normal `function`, not in an arrow function; `event.currentTarget` works in both).

`event.stopPropagation()` stops the way up.

## Delegation
Instead of one handler on each of 100 list items, put one handler on the list and look where the event came from.

> **Definition (delegation).** The event is handled on a common parent, but the code works with an inner element that matches a selector.

Why it is better: one handler for any number of elements, and it also works for elements that are added later.

```
list.addEventListener('click', event => {
  if (!event.target.matches('li')) return;
  event.target.classList.toggle('done');
});
```

> **Pitfall.** `matches` on the target fails when the item has inner elements. In `<a><span>Text</span></a>` the target is the `span`, not the link. `closest` solves this: it goes up from the target to the first match.

A helper for all cases:

```
function delegate(parent, type, selector, handler) {
  parent.addEventListener(type, function (event) {
    const target = event.target.closest(selector);
    if (target && this.contains(target)) handler.call(target, event);
  });
}
delegate(list, 'click', 'li', function () { this.classList.toggle('done'); });
```
`handler.call(target, event)` sets `this` to the matching element. The `contains` test rejects a match above the parent.

## Worked examples
> **Example (log a link with SHIFT).** One delegated `click` handler on the list. If `event.shiftKey` is false, return at once and the link works normally. Otherwise call `preventDefault()` and log `this.href`.

> **Example (behaviour by attribute).** A button `<button data-toggle-id="info">` opens and closes the element with this id. One handler on `document` serves every such button on the page:

```
document.addEventListener('click', e => {
  const id = e.target.dataset.toggleId;
  if (!id) return;
  const box = document.getElementById(id);
  box.hidden = !box.hidden;
});
```

## Events from code
`elem.dispatchEvent(new Event('change', { bubbles: true }))` fires a built-in event. Own events carry data in `detail`:

```
elem.addEventListener('score', e => console.log(e.detail));
elem.dispatchEvent(new CustomEvent('score', { detail: 42 }));
```
This is also how a UI test works: set the input value, call `button.click()`, compare the text of the output.

## Older ways
`<button onclick="hello()">` and `button.onclick = hello;` still work and appear in old code. They mix HTML and code, or allow only one handler for each event.

## In one minute
- `addEventListener(type, fn)`, without brackets after `fn`.
- `target` = where it happened, `this` = where it is handled.
- `preventDefault` for links, forms and keys.
- Events bubble up, so one parent can handle many children.
- Delegation: `closest(selector)`, then check `contains`.
- Delegation also covers elements that do not exist yet.
