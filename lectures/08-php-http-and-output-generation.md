# 08 - HTTP, PHP and Generating Output

> Summary of lecture 08 of Web Programming. Not official material.

From here the program runs on the server. Its job is always the same: read the request, calculate, and print a page.

## HTTP
> **Definition.** HTTP is a protocol of requests and responses. The client always starts. Each message has a start line, headers, an empty line and an optional body.

```
GET /films.php?year=2004 HTTP/1.1        HTTP/1.1 200 OK
Host: example.com                        Content-Type: text/html
Accept: text/html                        Content-Length: 1750

                                         <!DOCTYPE html> ...
```

| Method | Meaning | Status | Meaning |
|---|---|---|---|
| GET | read a resource | 2xx | success (200 OK) |
| POST | send data to process | 3xx | look somewhere else |
| PUT, PATCH | replace, change a part | 4xx | error of the client (404 not found, 403 forbidden) |
| DELETE | delete | 5xx | error of the server (500) |

For a static file the server only sends the file. For a `.php` file it starts the program and sends what the program prints. The rules for this data exchange are called CGI, so any language that can print could be used.

## PHP compared with JavaScript
| | JavaScript | PHP |
|---|---|---|
| variable | `let x = 5;` | `$x = 5;` |
| join texts | `a + b` | `$a . $b` |
| length of an array | `a.length` | `count($a)` |
| object member | `o.name` | `$o->name` |
| loop over an array | `for (const e of a)` | `foreach ($a as $e)` |
| semicolon | optional | required |

- Text in double quotes replaces variables: `"Hello {$name}"`. Text in single quotes stays as it is.
- `$a ?? $b` gives `$a` if it exists and is not null, otherwise `$b`. This is the usual way to handle missing input.
- `$a <=> $b` gives -1, 0 or 1 and is made for sorting.
- `===` compares value and type, as in JavaScript.

> **Mistake.** Using `+` to join texts. `+` always means addition; with words PHP stops with an error.

## Functions
```
declare(strict_types=1);
function add(int $a, int $b = 1): int { return $a + $b; }

function increase(int &$n): void { $n++; }   // & passes by reference
```
With `strict_types` a wrong type is an error; without it PHP converts silently.

> **Pitfall.** A function does not see the variables outside. An anonymous function takes them with `use`, an arrow function sees them by itself:

```
$min = 3;
$big = array_filter($list, function ($e) use ($min) { return $e > $min; });
$big = array_filter($list, fn($e) => $e > $min);
```

## Arrays
A PHP array is a list of key-value pairs that keeps its order. It is used as a list, as a record and as a dictionary.

```
$fruits = ['apple', 'pear'];
$fruits[] = 'plum';                          // add at the end
$film = ['title' => 'Up', 'year' => 2009];   // record
foreach ($film as $key => $value) echo "$key: $value\n";
```

| Pattern | Function |
|---|---|
| copy with a function | `array_map($fn, $arr)` |
| selection | `array_filter($arr, $fn)` |
| summation | `array_sum($arr)`, `array_reduce($arr, $fn, $start)` |
| search | `in_array($e, $arr)`, `array_search($e, $arr)` |
| keys, values | `array_keys($arr)`, `array_values($arr)` |

> **Pitfall.** `array_filter` keeps the old keys, so the result can have the keys 0 and 3. Use `array_values` to number them again. Also note the order of the parameters: `array_map` has the function first, `array_filter` the array.

Arrays are copied when they are assigned, unlike in JavaScript. Objects are not.

## Classes
```
class Child {
  public function __construct(protected string $name) {}
  public function introduce(): string { return "I am {$this->name}"; }
}
class Pupil extends Child {
  public function __construct(string $name, private int $grade) {
    parent::__construct($name);
  }
}
```
Members are `public`, `protected` or `private`. Interfaces, abstract classes and static members work as in Java or C#.

## Generating the page
Everything outside `<?php ... ?>` is printed as it is.

> **Method.** 1) Write the page with fixed example data (static prototype). 2) Put the data into PHP variables at the top of the file. 3) Replace only the changing parts by PHP.

```
<?php $errors = ['Name is missing', 'Age is not a number']; ?>
<?php if ($errors) : ?>
  <ul>
    <?php foreach ($errors as $error) : ?>
      <li><?= htmlspecialchars($error) ?></li>
    <?php endforeach ?>
  </ul>
<?php endif ?>
```
`<?= $x ?>` is short for printing `$x`. The form with `:` and `endif` or `endforeach` is easier to read between HTML tags than curly brackets.

> **Rule.** Calculation first, output last. No calculation inside the HTML part.

> **Warning.** Data that came from a user must be printed with `htmlspecialchars`. Otherwise somebody can put a script into the page of others (XSS).

For debugging use `var_dump($x)` or `print_r($x)`, and look at the page source in the browser.

## In one minute
- Client asks, server answers: start line, headers, empty line, body.
- PHP prints the page; the browser never sees the PHP code.
- `$` before names, `.` joins texts, `??` for missing values.
- One array type for lists, records and dictionaries.
- Static prototype, then `<?= ?>`, `if :` and `foreach :`.
- Escape user data with `htmlspecialchars`.
