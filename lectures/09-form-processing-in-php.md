# 09 - Input from the Client and Form Processing

> Summary of lecture 09 of Web Programming. Not official material.

A server program gets its input from the request. This lecture shows how data travels from a link or form to PHP, and how to handle wrong input without losing what the user typed.

## How data travels
> **Definition (query string).** Pairs `name=value` joined with `&`, for example `title=Tom+%26+Jerry&year=1940`. Special characters are encoded; `urlencode` does this in PHP.

| | GET | POST |
|---|---|---|
| where | in the URL after `?` | in the body of the request |
| amount | small (about 2 kB is safe) | large |
| bookmark, back button | works | the browser asks before sending again |
| use for | searching, filtering, reading | saving, changing, passwords, files |
| in PHP | `$_GET` | `$_POST` |

A typed address and a link always use GET. A form chooses with `method`, and JavaScript can send any method with `fetch`.

`$_SERVER` holds the details of the request, for example `$_SERVER['REQUEST_METHOD']`. Uploaded files are in `$_FILES`, cookies in `$_COOKIE`.

## What a form sends
> **Rule.** Only elements with a `name` are sent. The `id` is for labels and scripts and is never sent. Disabled elements are left out.

| Element | Sent |
|---|---|
| text, password, hidden, textarea | always, also when empty |
| checkbox, radio | only if checked; without `value` the text `on` |
| select | the value of the chosen option |
| several choices | use `name="colors[]"`, PHP makes an array |
| file | only with `method="post"` and `enctype="multipart/form-data"` |

> **Example.** This form sends `foo=bar&news=on`: the second field has no name, the third box is not checked.

```
<input type="text" name="foo" value="bar">
<input type="text" id="second" value="lost">
<input type="checkbox" name="offers">
<input type="checkbox" name="news" checked>
```

> **Mistake.** Reading `$_POST['offers']` without a test. An empty checkbox sends nothing, so the key does not exist. Use `isset($_POST['offers'])`.

## Checking the input
Input can be missing, empty, of the wrong type or out of range, and everything arrives as text. HTML attributes such as `required` do not help here, because a request can be made without the form.

> **Method.** Keep three arrays apart: `$input` (raw), `$data` (checked and converted), `$errors` (messages by field name). Calculate only with `$data`.

```
function validate(array $input, array &$data, array &$errors): bool {
  $radius = trim($input['radius'] ?? '');
  if ($radius === '') {
    $errors['radius'] = 'Radius is required';
  } elseif (!is_numeric($radius)) {
    $errors['radius'] = 'Radius is not a number';
  } elseif ((float)$radius <= 0) {
    $errors['radius'] = 'Radius must be positive';
  } else {
    $data['radius'] = (float)$radius;
  }
  return !$errors;
}
```

The order of the tests matters: exists, not empty, right type, right range. `filter_var` has ready tests:

```
filter_var($text, FILTER_VALIDATE_INT)       // number or false
filter_var($text, FILTER_VALIDATE_EMAIL)
```

> **Pitfall.** `if (!filter_var('0', FILTER_VALIDATE_INT))` says that 0 is wrong, because 0 counts as false. Compare with `=== false`. `empty('0')` is true for the same reason.

## A page that sends the form to itself
```
<?php
function circumference(float $r): float { return 2 * $r * pi(); }

$data = []; $errors = []; $result = null;
if ($_GET && validate($_GET, $data, $errors)) {
  $result = circumference($data['radius']);
}
?>
<form action="" method="get" novalidate>
  Radius: <input name="radius" value="<?= htmlspecialchars($_GET['radius'] ?? '') ?>">
  <span class="error"><?= $errors['radius'] ?? '' ?></span>
  <button>Calculate</button>
</form>
<?php if ($result !== null) : ?>
  <p>Circumference: <?= round($result, 2) ?></p>
<?php endif ?>
```
For radius 10 the answer is 62.83. The first test `if ($_GET ...)` is needed, otherwise the empty page would already show errors.

> **Rule (a friendly form).** After an error the user sees 1) that something is wrong, 2) at which field, 3) the values already typed. After success the user sees the result and the input that was used.

### Keeping the values
| Element | Code |
|---|---|
| text | `value="<?= htmlspecialchars($_POST['name'] ?? '') ?>"` |
| textarea | the text between the tags, without extra spaces |
| checkbox | `<?= isset($_POST['news']) ? 'checked' : '' ?>` |
| radio | `<?= ($_POST['size'] ?? '') === 'M' ? 'checked' : '' ?>` |
| select | the same with `selected` on the option |

Passwords are never written back.

## In one minute
- Data comes as `name=value`; no `name`, no data.
- GET for reading, POST for changing.
- `$_GET`, `$_POST`, always with `??` or `isset`.
- Raw input, checked data and errors in three arrays.
- Business logic in functions that know nothing about `$_POST`.
- Show errors at the field and keep the typed values.
