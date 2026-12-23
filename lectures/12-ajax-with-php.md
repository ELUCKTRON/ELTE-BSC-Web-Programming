# 12 - AJAX with a PHP Server

> Summary of lecture 12 of Web Programming. Not official material.

Lecture 07 showed the client side of AJAX. Now both sides are ours: a JavaScript page that asks, and a PHP script that answers with data instead of a whole page.

## The server side
> **Rule.** For the server an AJAX request is a normal HTTP request. The script reads its input, calculates and prints. Only the printed thing is different: a piece of data.

```
<?php
$composers = ['Mozart', 'Dvorak', 'Beethoven'];
$filter = $_GET['q'] ?? '';
$hits = array_values(array_filter($composers,
  fn($c) => $filter === '' || stripos($c, $filter) !== false));
header('Content-Type: application/json');
echo json_encode($hits);
```

> **Mistake.** Anything else in the output breaks the JSON: a `var_dump`, a warning, or HTML around the PHP block. Look at the answer in the Network tab.

> **Pitfall.** Without `array_values` the filtered array can have the keys 0 and 2, and `json_encode` then writes an object `{"0":...}` instead of a list.

## Answer formats
| Format | PHP | Client |
|---|---|---|
| JSON | `echo json_encode($data)` | `await response.json()` |
| HTML part | a template without `<html>` | `await response.text()`, then `innerHTML` |
| plain text | `echo implode(',', $data)` | `await response.text()`, then `split` |
| binary (picture) | file content | `await response.blob()` |

JSON is the normal choice: the client gets data and decides how to show it. An HTML part is quick if the server already has the template. XML is rare today.

> **Warning.** Running program code from an answer with `eval` gives the server, or anybody between, full power over the page. Do not do it.

## Sending data
### GET: in the URL
```
const params = new URLSearchParams({ q: input.value, page: 1 });
const response = await fetch(`search.php?${params}`);
```
`URLSearchParams` does the encoding.

### POST with form data
```
form.addEventListener('submit', async e => {
  e.preventDefault();
  const response = await fetch('save.php', {
    method: 'POST',
    body: new FormData(form)
  });
  message.innerText = await response.text();
});
```
`FormData` collects all fields with a `name`, files too, and PHP finds them in `$_POST` and `$_FILES`. More values are added with `formData.append('key', 'value')`.

> **Mistake.** Setting `Content-Type` by hand together with `FormData`. The browser must do it, because the header also contains the separator between the parts.

### POST with JSON
For nested data. PHP does **not** fill `$_POST` in this case:

```
await fetch('save.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ type: 'drama', titles: ['Hamlet', 'Macbeth'] })
});
```
```
$data = json_decode(file_get_contents('php://input'), true);
```

| Client sends | PHP reads |
|---|---|
| URL parameters | `$_GET` |
| `FormData` | `$_POST`, `$_FILES` |
| JSON body | `php://input` with `json_decode` |

A JSON text can also travel in a hidden field of a normal form, without AJAX.

## Data from PHP to JavaScript without AJAX
If the data is known when the page is made, no second request is needed:

```
<script>
  const films = <?= json_encode($films, JSON_HEX_TAG) ?>;
</script>
```
JSON is valid JavaScript, so it can be written directly. `JSON_HEX_TAG` prevents that a text with `</script>` ends the block.

Another clean place is an attribute, `data-films="<?= htmlspecialchars(json_encode($films)) ?>"`, read with `JSON.parse(elem.dataset.films)`.

## Limits
- **Same-origin policy:** a script can read answers only from its own protocol, host and port. Another server must allow it with the header `Access-Control-Allow-Origin` (CORS).
- JSONP is an old way around this with a `<script>` element. It runs foreign code; use CORS.
- **No push:** the client always starts. For news from the server the page asks again after some time, or uses WebSocket or Server-Sent Events.
- The header `X-Requested-With: XMLHttpRequest` can tell the server that a request is AJAX, but anybody can send it. It is not a protection.

> **Rule.** An AJAX script is a public address like every page. It must check the session, the rights and the input itself.

> **Method (live search).** 1) Listen to `input`. 2) Wait about 300 ms with `setTimeout` and cancel the older timer. 3) Send the request. 4) Ignore an answer if a newer request was sent. 5) Make the list from the data.

## In one minute
- PHP prints JSON instead of a page; nothing else may be printed.
- `FormData` goes to `$_POST`; a JSON body goes to `php://input`.
- `URLSearchParams` for GET.
- PHP data in a page: `json_encode` inside `<script>`.
- Other servers need CORS.
- Check session and input in every AJAX script too.
