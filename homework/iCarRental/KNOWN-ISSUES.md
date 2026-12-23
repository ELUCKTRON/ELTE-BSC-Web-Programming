# Known issues

- `debug-print-all-users.php` is a test page. It prints all users without a login. Delete it before you use this project on a real server.
- `loginAndSignUp.php`: the form calls `Signup.php`, but the file is `SignUp.php`. On Linux this gives "404 Not Found", on Windows it works.
- `SignUp.php`: the same email can be registered twice, because the list of emails stays empty (a `return` is missing in the `$allusers` line).
- `Login.php`: an unknown email can show a PHP warning instead of an error message.
- The same car can be booked twice for the same days.
