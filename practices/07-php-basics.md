# 07 - PHP Basics: Templates, Arrays and Loops

> Summary of practice class 07 of Web Programming. Not official material.

## What the class covers
The first server-side class: how a PHP page produces HTML, mixing PHP and HTML, variables and functions, indexed and associative arrays, the alternative loop syntax for templates, generating form options from data, reading simple GET input, classes with constructors, and array functions such as `array_filter` and `array_map`.

## How a PHP page runs
The browser asks the web server for `index.php`; PHP runs the code on the server and sends back only the resulting HTML. The visitor never sees the PHP source. A plain `.html` file is sent as it is.

> **Method.** Write each page in three parts: *input* (read data and request parameters), *processing* (compute), *output* (the HTML template at the bottom, which only prints prepared values).

## PHP inside HTML
```php
<?php
$name = "World";
function factorial($n) {
  $f = 1;
  for ($i = 2; $i <= $n; $i++) { $f *= $i; }
  return $f;
}
?>
<h1>Hello <?= $name ?>!</h1>
<p>5! = <?= factorial(5) ?></p>
```
- `<?php ... ?>` runs code; `<?= expr ?>` is a short form of `<?php echo expr; ?>`.
- Variables start with `$`; statements end with `;`; strings join with `.` (not `+`).

## Arrays
An indexed array and an associative array (key to value) use the same type.

```php
$nums = [5, 4, 8];
$nums[] = 10;                  // append
$genres = ["8" => "Drama", "4" => "Action"];
echo $genres["8"];             // Drama
print_r($genres);              // debug dump
```

```php
foreach ($nums as $value) { echo $value; }
foreach ($genres as $id => $label) { echo "$id: $label"; }
```

> **Note.** A JS object `{ key1: "v" }` corresponds to the PHP associative array `["key1" => "v"]`; a list of records is an array of associative arrays.

## Loops in templates
Inside HTML the colon form is easier to read than braces.

```php
<ul>
  <?php foreach ($messages as $m) : ?>
    <li><?= $m ?></li>
  <?php endforeach ?>
</ul>
```
The same works with `for ... : endfor`, `if ... : endif`. A loop can even change tag names or styles, for example `font-size: <?= $i * 10 ?>px`.

## Generating a form from data
A `select` whose options come from an associative array: the key goes into `value`, the label is shown.

```php
<form action="" method="get">
  <select name="genre">
    <?php foreach ($genres as $id => $label) : ?>
      <option value="<?= $id ?>"><?= $label ?></option>
    <?php endforeach ?>
  </select>
  <button>Send</button>
</form>
```
Submitting sends `?genre=8` in the URL; the next request reads it as `$_GET["genre"]`.

Checkboxes with the name `items[]` arrive as an array of the checked values: `implode(", ", $_GET["items"])` lists them.

> **Pitfall.** `$_GET["genre"]` raises a warning when the parameter is missing. Check first: `isset($_GET["genre"]) ? $_GET["genre"] : "none"`, or shorter `$_GET["genre"] ?? "none"`.

## Classes and arrays of objects
```php
class Person {
  public $name, $age;
  public function __construct($name, $age) {
    $this->name = $name;
    $this->age = $age;
  }
}
$people = [new Person("Ann", 20), new Person("Ben", 31)];
echo $people[1]->name;   // properties use ->
```

Finding the oldest: start with the first element and replace it in a `foreach` when a larger age appears. Filtering and mapping use callbacks:

```php
$adults = array_filter($people, fn($p) => $p->age >= 21);
$names  = array_map(fn($p) => $p->name, $adults);
echo implode(", ", $names);
```

> **Pitfall.** `array_filter` keeps the original keys, so the result may start at index 1. Wrap it in `array_values()` when you need `[0]`.

## Common mistakes
- Using `+` to join strings (it adds numbers in PHP).
- Forgetting `$` in front of a variable, or `;` at the end of a statement.
- Opening a `.php` file directly from disk instead of through a server: the browser shows the source.
- Doing calculations in the middle of the HTML instead of in the processing part.
- Comparing with `==` where types matter; prefer `===`.

## In one minute
- PHP runs on the server and returns plain HTML.
- Page layout: input, processing, then an output template.
- `<?= ... ?>` prints a value; `foreach (...) : ... endforeach` loops inside HTML.
- Arrays are both lists and key-value maps; `$a[] = x` appends; `print_r` dumps.
- Generate `option`s from an array; the chosen value comes back in `$_GET`.
- Always check request parameters with `isset` or `??`.
- Classes: `__construct`, `$this->prop`, access with `->`; `array_filter`, `array_map`, `implode` for lists.
