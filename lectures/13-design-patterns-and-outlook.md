# 13 - Organizing PHP Code: PRG, MVC and Outlook

> Summary of lecture 13 of Web Programming. Not official material.

The last lecture puts the parts together. The question is no longer how to do something, but where the code for it belongs.

## Order in files
| Kind | Tools |
|---|---|
| logical | functions, classes, interfaces, namespaces |
| physical | one file for each unit, folders for each kind |

**Bootstrapping:** one file `_init.php` starts the session, loads the classes and opens the storages. Every page begins with `require_once '_init.php';`.

**Autoloading:** PHP asks for a class file only when the class is used first.

```
spl_autoload_register(function ($class) {
  require_once __DIR__ . '/classes/' . strtolower($class) . '.php';
});
```
`__DIR__` is the folder of this file, so the path is right no matter which page includes it.

Repeated parts of the page, such as header and footer, go into `partials/`.

## Post-Redirect-Get
**Problem:** a form is saved with POST and the same answer shows the result page. If the user presses reload, the browser sends the POST again and the record is saved twice.

> **Definition (PRG).** After a successful POST the server does not print a page. It answers with a redirect, and the browser loads the result page with GET. Reload then repeats only the harmless GET.

> **Rule.** GET shows, POST changes and redirects.

What happens after an error?

| Variant | After an error |
|---|---|
| loose | the POST request prints the form again with the messages |
| strict | redirect too; messages and typed values travel in the session |

### Flash data
Values that live in the session for exactly one more request:

```
function set_flash(string $key, $value): void { $_SESSION[$key] = $value; }

function get_flash(string $key, $default = null) {
  $value = $_SESSION[$key] ?? $default;
  unset($_SESSION[$key]);
  return $value;
}
```

> **Example (todo list).** `todos.php` (GET) reads `errors` and `old` from the flash data and prints the form and the list. `add-todo.php` (POST) prints nothing:

```
if (validate($_POST, $data, $errors)) {
  $todos->add(['text' => $data['text']]);
} else {
  set_flash('errors', $errors);
  set_flash('old', $_POST);
}
redirect('todos.php');
```

## Model-View-Controller
> **Definition.** MVC separates an application by responsibility.

| Part | Responsibility | Must not |
|---|---|---|
| Model | data and rules, access to the storage | print HTML or read `$_POST` |
| View | a template with the given data | load or change data |
| Controller | reads the request, calls the model, chooses view or redirect | contain HTML or file access |

The way of one request: router, controller, model, controller, view, browser.

### Front controller and router
In simple PHP each file is an address. In MVC only `index.php` is called. It is the **front controller**: it starts the session and the autoloader, then the **router** finds the controller for the path and the HTTP method.

```
$router = new Router();
$router->get('todos', TodoController::class, 'list');
$router->post('add-todo', TodoController::class, 'add');
$router->start();          // reads ?page=... and REQUEST_METHOD
```

The router keeps a table of routes. `start` looks for the first line with the same path and method, creates the controller and calls the method; if nothing fits, it answers with 404.

> **Example (controller method).** It asks the model for the data and gives them to a view:

```
public function list(): void {
  view('todo-list', [
    'todos'  => $this->todos->findAll(),
    'errors' => get_flash('errors', []),
  ]);
}
```

Typical folders: `controllers/`, `models/`, `views/`, `partials/`, `storage/`, `lib/` and `index.php`.

> **When to use it.** For three pages, separate files with PRG are enough. MVC pays off when many pages share the same data and layout. Frameworks such as Laravel bring router, views and database access ready-made.

## Protecting files from direct access
`storage/users.json` must not be readable by typing its address.

| Way | Level |
|---|---|
| only `index.php` in the web folder, everything else outside | best, works with every server |
| `.htaccess` with a deny rule in the folder | only Apache |
| each file tests a constant that `index.php` defines | application, does not protect `.json` files |

## Testing
- **Unit test:** one function, input and expected output (Jasmine for JavaScript, Kahlan or PHPUnit for PHP). It works well only if the logic is separate from `$_POST` and HTML.
- **Integration test:** several parts together, for example controller and storage.
- **UI test:** a program such as Puppeteer opens the page in a browser, clicks and compares the result.

> **Example.** For "select the positive numbers", test an empty list, only positive, only negative and mixed input.

## In one minute
- `_init.php` and autoloading keep the start of each page short.
- PRG: after a POST always redirect, so reload is harmless.
- Flash data carries errors and old values over the redirect.
- Model = data, View = template, Controller = decision.
- One entry point with a router; data files outside the web folder.
- Separate logic is testable logic.
