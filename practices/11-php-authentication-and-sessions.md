# 11 - PHP: Sessions, Login and Protected Pages

> Summary of practice class 11 of Web Programming. Not official material.

## What the class covers
Finishing CRUD in the contact manager (detail, edit, delete pages) and adding users: registration with hashed passwords, login and logout, remembering the logged-in user in a session, and keeping pages closed to visitors who are not logged in. The user logic lives in a reusable `Auth` class.

## Detail, edit and delete
- `detail.php?id=...`: read the id from `$_GET`; if it is missing or `findById` returns nothing, redirect to the list. Otherwise show the record, a link to edit and a delete button.
- `edit.php?id=...`: same lookup, then the add form with the same `validate` function. Fields are prefilled from the posted value first, then from the stored record: `$_POST["name"] ?? $contact["name"]`. On success, change the record and call `update($id, $contact)`.
- `delete.php`: accepts only POST. The detail page sends it with a one-button form.

```php
<form action="delete.php" method="post">
  <button name="id" value="<?= $contact["id"] ?>">Delete</button>
</form>
```

> **Pitfall.** Check the id before every lookup. `findById($_GET["id"])` without `isset` warns on a missing parameter, and using a `null` record later breaks the page.

## Sessions
HTTP is stateless: each request is independent. A *session* gives the browser a cookie with a random id, and PHP keeps an array for that id on the server.

```php
session_start();                 // before any output, on every page that uses it
$_SESSION["user"] = $user;       // remember
$user = $_SESSION["user"] ?? null;  // read on a later request
unset($_SESSION["user"]);        // forget
```

> **Rule.** Call `session_start()` once per request, at the very top, before any HTML or `echo`. It sends a cookie header, so it has the same "headers already sent" problem as `header()`.

> **Note.** The browser only stores the id. The user data stays on the server, so the visitor cannot change `$_SESSION` directly.

## Storing passwords
> **Rule.** Never save a password as plain text. Save `password_hash($pw, PASSWORD_DEFAULT)` and check a login with `password_verify($typed, $hash)`.

The hash contains the algorithm and a random salt, so two users with the same password get different hashes, and the password cannot be read back from the file.

> **Pitfall.** Do not compare hashes with `===` (`password_hash` gives a new string every time). Always use `password_verify`.

## The Auth class
| Method | Does |
|---|---|
| `__construct($userStorage)` | takes the user storage; loads the user from `$_SESSION` if there is one |
| `register($data)` | saves username, hashed password, full name and a roles list such as `["user"]` |
| `user_exists($username)` | `findOne(["username" => ...])` is not `null` |
| `authenticate($u, $p)` | finds the user whose name matches and whose hash verifies; returns it or `null` |
| `login($user)` / `logout()` | write or remove `$_SESSION["user"]` |
| `is_authenticated()` | is there a user? |
| `authorize($roles)` | is the user logged in and does the user have one of the roles? |

Passing the storage into the constructor (instead of creating it inside) keeps `Auth` independent of where users are stored.

## Registration and login flow
1. `register.php`: validate the fields; if the username exists, show "User already exists"; otherwise `register` and redirect to the login page.
2. `login.php`: `authenticate`; on failure set one general error (`$errors["global"] = "Login error"`), on success `login` and redirect to the list.
3. `logout.php`: `session_start`, `logout`, redirect to login.

> **Note.** The login error should not say whether the username or the password was wrong; that would tell an attacker which usernames exist.

## Protecting pages
Every private page begins the same way:

```php
session_start();
$auth = new Auth(new UserStorage());
if (!$auth->is_authenticated()) {
  redirect("login.php");    // header("Location: ...") + exit()
}
```
A small `redirect($page)` helper in `utils.php` makes sure `exit()` is never forgotten. After the check, `$auth->authenticated_user()["fullname"]` greets the user.

> **Pitfall.** Protecting only the list page is not enough. `add.php`, `edit.php`, `detail.php` and especially `delete.php` can be opened directly by URL, so each needs its own check.

## Common mistakes
- `session_start()` after output, or called twice in one script (a notice that the session is already active).
- Hiding a link instead of checking on the server.
- Storing the plain password, or the password hash, in the session.
- Including the same class file twice: use `include_once`.

## In one minute
- Detail/edit/delete look up the record by id and redirect when it is missing.
- Delete only via POST; edit pre-fills from `$_POST` then from the stored record.
- `session_start()` first; `$_SESSION` survives between requests of one browser.
- `password_hash` to store, `password_verify` to check.
- `Auth` wraps register, authenticate, login, logout, is_authenticated, authorize.
- Every private page starts with the login check and a `redirect` that calls `exit`.
