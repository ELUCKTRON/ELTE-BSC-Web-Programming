# 10 - PHP CRUD: Validating and Saving Contacts

> Summary of practice class 10 of Web Programming. Not official material.

## What the class covers
Continuing the JSON-backed contact manager: the four CRUD operations and which page does each, full server-side validation of a form that contains an *array* of fields (several emails), keeping the input after an error, escaping, and the Post/Redirect/Get flow that ends every successful save.

## CRUD and the pages of an app
> **Definition.** *CRUD*: Create, Read, Update, Delete, the four basic operations on stored records.

| Operation | Page | Request | Storage call |
|---|---|---|---|
| Read many | `index.php` | GET | `findAll()` |
| Read one | `detail.php?id=...` | GET | `findById($id)` |
| Create | `add.php` | GET shows form, POST saves | `add($record)` |
| Update | `edit.php?id=...` | GET shows filled form, POST saves | `update($id, $record)` |
| Delete | `delete.php` | POST with the id | `delete($id)` |

> **Rule.** Requests that only read use GET; requests that change data use POST. A link can be followed by a browser prefetch or a search engine, so deleting through a GET link is dangerous.

## Form fields that form an array
Naming several inputs `emails[]` makes PHP collect them into one array.

```html
<input type="email" name="emails[]">
<input type="email" name="emails[]">
<input type="email" name="emails[]">
```
After submitting, `$_POST["emails"]` is for example `["a@example.org", "", "b@example.com"]`: empty boxes arrive as empty strings.

## Validating the email list
> **Method.** Check in layers: the key exists; it is an array; after removing empty strings at least one is left; every remaining one is a valid email. Only then store the cleaned list.

```php
if (!isset($post["emails"]) || !is_array($post["emails"])) {
  $errors["emails"] = "Emails are missing";
} else {
  $filled = array_filter($post["emails"], fn($e) => trim($e) !== "");
  $valid  = array_filter($filled, fn($e) => filter_var($e, FILTER_VALIDATE_EMAIL) !== false);
  if (count($filled) === 0)               $errors["emails"] = "Give at least one email";
  elseif (count($valid) !== count($filled)) $errors["emails"] = "Some emails are invalid";
  else $data["emails"] = array_values($valid);
}
```

> **Example.** Input `["ann@example.org", "", "oops"]`: `$filled` keeps two entries, `$valid` keeps one, the counts differ, so the error "Some emails are invalid" is shown and nothing is saved.

> **Pitfall.** `array_filter` keeps the keys (`[0 => ..., 2 => ...]`). `json_encode` then writes an object `{"0": ..., "2": ...}` instead of a list. `array_values` renumbers it.

> **Pitfall.** Never trust a field being an array or a string. A user can send `emails=abc` without brackets; `is_array` stops the following code from crashing.

## The validate function
- `validate($post, &$data, &$errors)` returns `true` when there are no errors.
- Errors are stored by field name (`$errors["name"]`, `$errors["emails"]`) so each message can be printed next to its own field.
- Cleaned values go into `$data`; the rest of the page uses `$data`, never `$_POST`, after validation.
- Names are trimmed and escaped before saving, e.g. with `htmlentities(trim(...))`, or escaped later when printed.

## Sticky form with errors next to the fields
```php
Name: <input name="name" value="<?= htmlspecialchars($_POST["name"] ?? "") ?>">
<?php if (isset($errors["name"])) : ?><span class="error"><?= $errors["name"] ?></span><?php endif ?>

<input name="emails[]" value="<?= htmlspecialchars($_POST["emails"][0] ?? "") ?>">
```
`?? ""` covers both the first visit (nothing posted) and a missing element. A CSS rule like `input + span { color: red; }` styles the message right after the field.

## Post/Redirect/Get
```php
if (count($_POST) > 0 && validate($_POST, $data, $errors)) {
  $cs = new ContactStorage();
  $cs->add(["name" => $data["name"], "emails" => $data["emails"]]);
  header("Location: index.php");
  exit();
}
// otherwise: show the form, with errors if it was posted
```

> **Pitfall.** `header()` must run before any output. A debug `print_r($_POST)` or even a blank line before `<?php` prints something, after which the redirect fails with "headers already sent".

## Common mistakes
- Saving empty strings from the unused email boxes.
- Validating only in the browser with `required` and `type="email"`; the form uses `novalidate` precisely to test the server checks.
- Printing user input back into the page without escaping.
- Forgetting `exit()` after the redirect.

## In one minute
- CRUD maps to pages: list, detail, add, edit, delete; reading by GET, changing by POST.
- `name="emails[]"` sends an array; empty boxes are empty strings.
- Validate in layers: exists, is array, non-empty after filtering, each valid.
- `array_filter` then `array_values` to get a clean list for JSON.
- Errors keyed by field, cleaned values in `$data`.
- Refill the form from `$_POST` with `?? ""` and `htmlspecialchars`.
- On success: save, `header("Location: ...")`, `exit()`.
