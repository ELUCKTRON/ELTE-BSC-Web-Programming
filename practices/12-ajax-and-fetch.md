# 12 - AJAX with fetch: Filtering Without Reloading

> Summary of practice class 12 of Web Programming. Not official material.

## What the class covers
Each logged-in user now sees only their own contacts, and the list gets a name filter that works in two ways: as an ordinary GET form that reloads the page, and as AJAX, where JavaScript sends the request with `fetch`, a PHP endpoint answers with JSON, and the script redraws only the table body.

## Records that belong to a user
When a contact is created, the id of the logged-in user is stored with it: `"user_id" => $auth->authenticated_user()["id"]`. Every page then limits itself to that user.

```php
$me = $auth->authenticated_user()["id"];
$contacts = $cs->findMany(fn($c) => $c["user_id"] === $me);
```

> **Rule.** Check ownership on the server for single records too. If `detail.php?id=...` only checks login, any user can read anyone's contact by changing the id in the URL. Redirect when `$contact["user_id"] !== $me`. The same applies to edit and delete.

## Filter with a normal form
```php
$name = $_GET["name"] ?? "";
$contacts = $cs->findMany(fn($c) =>
  $c["user_id"] === $me && ($name === "" || str_contains($c["name"], $name)));
```
The form `<form method="get">` with a `name` field reloads the page as `index.php?name=...`. This works even with JavaScript turned off.

## AJAX: the idea
> **Definition.** *AJAX*: JavaScript sends an HTTP request in the background and updates part of the page with the answer, without loading a new page.

The steps:
1. A listener catches the form's `submit` and calls `preventDefault()` so the browser does not reload.
2. `fetch` sends a GET request to a small PHP endpoint with the filter value.
3. The endpoint runs the same query and prints the result as JSON.
4. The script parses the JSON and rebuilds the `tbody` from it.

## The PHP endpoint
```php
// ajax-filter.php
session_start();
// ... same login check as the other pages ...
$result = $cs->findMany(/* same condition as above */);
header("Content-Type: application/json");
echo json_encode($result);
```
It outputs no HTML at all, only data. The session cookie is sent automatically by `fetch` to the same site, so the login check still works.

> **Pitfall.** Any extra output (a debug `print_r`, a warning, a blank line outside `<?php`) breaks the JSON, and `response.json()` then throws.

## The JavaScript side
```javascript
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const name = this.querySelector("[name='name']").value;
  const res = await fetch(`ajax-filter.php?name=${encodeURIComponent(name)}`);
  const contacts = await res.json();
  tbody.innerHTML = Object.values(contacts)
    .map(c => `<tr><td>${c.name}</td><td>${c.emails.join(", ")}</td></tr>`)
    .join("");
});
```

| Piece | Meaning |
|---|---|
| `async function` | a function in which `await` may be used |
| `await fetch(url)` | waits for the response headers, gives a `Response` |
| `await res.json()` | waits for the body and parses it as JSON |
| `Object.values(obj)` | the storage returns an object keyed by id; this turns it into an array for `map` |

> **Pitfall.** Without `encodeURIComponent`, a filter value containing `&`, `#` or a space changes the meaning of the URL.

> **Pitfall.** `fetch` does not fail on HTTP errors such as 404 or 500; check `res.ok` before parsing. It rejects only on network errors.

> **Pitfall.** Putting data into `innerHTML` without escaping lets stored HTML run in the page. Escape the values, or build the cells with `textContent`.

> **Note.** A table needs explicit `thead` and `tbody` so the script can replace only the rows and keep the header.

## Progressive enhancement
The page works first as a plain form (server-side filter); the script only *improves* it by avoiding the reload. If the script fails to load, the form still submits normally. Both paths should use the same filter condition, ideally from one shared PHP function.

## Other details in the code
- `redirect()` already adds `Location:`; calling `redirect("Location: index.php")` produces a broken header. Pass only the page name.
- The same storage classes can save with `SerializeIO` (a `.data` file) instead of JSON by changing one constructor line.

## In one minute
- Store `user_id` with each record; filter lists and check single records by owner on the server.
- A GET filter form works without JavaScript; AJAX improves it.
- AJAX: catch `submit`, `preventDefault`, `fetch` an endpoint, `await res.json()`, re-render part of the page.
- The endpoint repeats the login check, sets `Content-Type: application/json`, and prints only `json_encode(...)`.
- Encode query values with `encodeURIComponent`; check `res.ok`.
- `Object.values` turns an id-keyed object into an array; render rows into `tbody`.
