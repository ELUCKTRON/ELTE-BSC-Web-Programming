# 08 - PHP: GET Parameters and Input Validation

> Summary of practice class 08 of Web Programming. Not official material.

## What the class covers
Reading request data on the server (`$_GET`, `$_POST`, `$_SERVER`), checking it step by step before using it, collecting error messages, keeping the user's input in the form after a failed submit, escaping output, and filtering a list by URL parameters.

## Where request data comes from
| Variable | Contains |
|---|---|
| `$_GET` | parameters from the URL query string, `?a=1&b=2` |
| `$_POST` | fields of a form sent with `method="post"` |
| `$_SERVER["REQUEST_METHOD"]` | `"GET"` or `"POST"` |
| `$_SERVER["REMOTE_ADDR"]` | the visitor's IP address |

> **Rule.** Everything in `$_GET` and `$_POST` is a string (or an array of strings) written by the user. Never trust it: check it is present, non-empty and well-formed before using it.

A useful habit while learning: `print_r($_GET);` at the top shows exactly what arrived.

## Exercise: background colour from the URL
The page reads `color`, accepts it only if it looks like `#rrggbb`, and otherwise keeps a default.

```php
$color = "#aaaaaa";
if (isset($_GET["color"]) && preg_match('/^#[0-9a-fA-F]{6}$/', $_GET["color"]) === 1) {
  $color = $_GET["color"];
}
```
```php
<style> body { background-color: <?= $color ?>; } </style>
```

> **Pitfall.** In a URL `#` starts the fragment, which the browser never sends. A link `?color=#ff0000` arrives as an empty value; write it encoded as `?color=%23ff0000`. A colour `input` in a form is encoded automatically.

> **Example.** `?color=%2300ff00` gives a green page; `?color=green`, `?color=` or no parameter all fall back to grey, because the regular expression does not match.

## Exercise: solver for $ax + b = 0$
> **Method.** Validate each field in a fixed order and stop at the first failure for that field: set? not empty after `trim`? a number? a valid value? Only when the error list is empty, compute.

```php
$errors = [];
if (count($_GET) > 0) {
  if (!isset($_GET["a"]))                 $errors[] = "a is missing";
  elseif (trim($_GET["a"]) === "")        $errors[] = "a is empty";
  elseif (filter_var($_GET["a"], FILTER_VALIDATE_FLOAT) === false)
                                          $errors[] = "a is not a number";
  else { $a = (float)$_GET["a"]; if ($a === 0.0) $errors[] = "a cannot be 0"; }
  // same chain for b
  if (count($errors) === 0) $x = -$b / $a;
}
```

The solution is $x = -\frac{b}{a}$, defined only for $a \neq 0$.

> **Pitfall.** `-$b / 2 * $a` is evaluated left to right as $(-b/2)\cdot a$, which is wrong. Write `-$b / $a` and test with known values, e.g. $a = 2$, $b = 4$ gives $x = -2$.

> **Pitfall.** Use `=== false` with `filter_var`: the valid input `"0"` gives `0.0`, which is falsy, so a plain `if (!filter_var(...))` would reject it.

`count($_GET) > 0` separates the first visit (show an empty form, no errors) from a submit.

## Showing errors and keeping input
```php
<ul>
  <?php foreach ($errors as $e) : ?><li><?= $e ?></li><?php endforeach ?>
</ul>
<input name="a" value="<?= htmlspecialchars($_GET["a"] ?? "") ?>">
<?php if (isset($x)) : ?><p>x = <?= $x ?></p><?php endif ?>
```
Refilling the fields with what the user typed (a *sticky form*) saves them from typing everything again.

> **Rule.** Escape user data when printing it into HTML with `htmlspecialchars`, otherwise input such as `<script>` becomes part of the page (cross-site scripting).

## GET or POST
- GET: parameters visible in the URL, can be bookmarked; good for searches and filters.
- POST: data in the request body; use it for forms that change something or carry longer or private data. Check `$_SERVER["REQUEST_METHOD"] === "POST"` before reading `$_POST`.

## Exercise: filtering a table by parameters
A list of records (name, position, salary) is shown in a table, filtered by an optional name part and an optional position from a `select`.

```php
$name = $_GET["name"] ?? "";
$pos  = $_GET["pos"] ?? "";
$rows = array_filter($people, function ($p) use ($name, $pos) {
  return ($name === "" || stripos($p["name"], $name) !== false)
      && ($pos === "" || $p["position"] === $pos);
});
```
- An empty filter means "no condition".
- `use (...)` brings outer variables into the anonymous function.
- `array_column($people, "salary")` with `max` finds the top salary to highlight that row.
- `array_unique(array_column(...))` gives the options for the position `select`; mark the current one with `selected`.
- A link `?person=<?= urlencode($name) ?>` opens a detail view for one record.

> **Pitfall.** `stripos` returns `0` when the match is at the start, which is falsy; compare with `!== false`.

## Exercise: restricting access by IP
`strpos($_SERVER["REMOTE_ADDR"], "10.0.") === 0` checks that the address starts with an allowed prefix. If not, print a message *and* stop with `exit`, otherwise the rest of the page is still sent.

## In one minute
- `$_GET`, `$_POST`, `$_SERVER` hold the request; all values are untrusted strings.
- Validate in order: set, not empty, right format (`filter_var`, `preg_match`), valid value.
- Collect messages in `$errors`; compute only when it is empty.
- Show errors in a list and refill fields from the request (`?? ""`).
- Escape output with `htmlspecialchars`; encode URL parts with `urlencode`.
- Compare `filter_var`, `strpos`, `stripos` results with `=== false` / `!== false`.
- GET for reading and filtering, POST for changing data.
