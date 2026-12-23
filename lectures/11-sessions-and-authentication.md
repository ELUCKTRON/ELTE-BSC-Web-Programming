# 11 - Sessions, Authentication and File Upload

> Summary of lecture 11 of Web Programming. Not official material.

HTTP forgets. Two requests of the same person have nothing in common for the server. A cart or a login needs a memory for each client.

## Where to keep the state
> **Definition.** HTTP is stateless: each request is independent of the ones before.

| Place | Good | Bad |
|---|---|---|
| URL (`?counter=3`) | can be bookmarked | visible, must be in every link, short |
| hidden form field | more data | works only with forms |
| cookie | sent automatically | about 4 kB, can be switched off |
| **session** on the server | the client cannot change it | needs space on the server |

The first three are on the client's side, so the user can change them. They must never decide about rights or prices.

A cookie is set with `setcookie('lang', 'en', time() + 3600)` and read in the *next* request from `$_COOKIE['lang']`.

## Sessions
> **Definition.** The data stays on the server. The client gets only a random session id, normally in a cookie, and sends it with every request.

```
session_start();                              // first, before any output
$_SESSION['counter'] = ($_SESSION['counter'] ?? 0) + 1;
echo $_SESSION['counter'];
```
In practice `$_SESSION` is a variable of one client that survives between requests.

> **Mistake.** "Headers already sent": `session_start`, `setcookie` and `header` work with HTTP headers, so nothing may be printed before them, not even an empty line before `<?php`.

> **Warning.** Whoever has the session id is that user. Use HTTPS, and call `session_regenerate_id(true)` after a login.

End of a session: `$_SESSION = []; session_destroy();`

## Authentication and authorization
| | Question |
|---|---|
| authentication | Who are you? |
| authorization | Are you allowed to do this? |

### Registration
> **Rule.** A password is never stored. Store its hash, made by a function for passwords.

1. Check the fields; the username must not exist yet.
2. Save the user with `password_hash($password, PASSWORD_DEFAULT)`.
3. Redirect to the login page.

The hash contains a random salt, so two users with the same password have different hashes.

### Login
```
$user = $users->findOne(['username' => $username]);
if ($user && password_verify($password, $user['password'])) {
  session_regenerate_id(true);
  $_SESSION['user_id'] = $user['id'];
  redirect('index.php');
}
$errors['global'] = 'Wrong username or password';
```

> **Mistake.** Hashing the typed password again and comparing with `===`. The salt is different each time, so it never matches. `password_verify` reads the salt from the stored hash.

One message for both errors is right: it does not tell a stranger which usernames exist.

### Protecting a page
```
function redirect(string $page): never {
  header("Location: $page");
  exit();
}

session_start();
if (!isset($_SESSION['user_id'])) redirect('login.php');
```

> **Mistake.** Forgetting `exit()` after the `Location` header. The browser leaves, but the script goes on and still does the forbidden work.

With roles (role-based access control) the user record has a list such as `['admin']`, and the page tests `in_array('admin', $user['roles'])`. For own data also test the owner: a logged-in user must not change the record of somebody else by typing another id.

> **Rule.** Hiding a button is not protection. Every page and every action checks the rights itself.

Logout: `unset($_SESSION['user_id'])`, or end the whole session.

These steps fit well into a class `Auth` with `register`, `authenticate`, `login`, `logout`, `is_authenticated` and `authorize`, which gets the user storage in its constructor.

## Uploading files
```
<form method="post" enctype="multipart/form-data">
  <input type="file" name="photo"> <button>Upload</button>
</form>
```
`$_FILES['photo']` has `name`, `type`, `tmp_name`, `error` and `size`. The file waits in a temporary place and must be moved:

```
$f = $_FILES['photo'] ?? null;
if ($f && $f['error'] === UPLOAD_ERR_OK) {
  $type = mime_content_type($f['tmp_name']);
  $ext = ['image/png' => 'png', 'image/jpeg' => 'jpg'][$type] ?? null;
  if ($ext) move_uploaded_file($f['tmp_name'], 'files/' . uniqid() . ".$ext");
}
```

> **Warning.** The name and the type come from the client and can be false. Use your own file name and an allowed list of types; otherwise somebody can upload a `.php` file and run it.

## Useful functions
- Text: `explode(',', $s)` splits, `implode(', ', $a)` joins, `trim`, `substr`, `strpos` (test with `=== false`), `preg_match`.
- Time: `time()` in seconds, `date('Y-m-d H:i')`, `strtotime('2025-12-24')`, and `DateTime` with `diff` for differences.
- Files of code: `require_once` stops if the file is missing, `include` only warns.
- Local server for testing: `php -S localhost:3000`.

## In one minute
- HTTP has no memory; the session adds one for each client.
- Client side: only an id. Server side: the data.
- `session_start()` before any output.
- `password_hash` to store, `password_verify` to check.
- `header('Location: ...')` always with `exit()`.
- Every page checks: logged in? allowed? own data?
