# 09 - PHP: Storing Data in JSON Files

> Summary of practice class 09 of Web Programming. Not official material.

## What the class covers
Keeping data between requests in files: reading and writing JSON (and CSV or serialized PHP), a reusable `Storage` class with an interface, one small subclass per data file, turning loaded arrays into objects, and the first page of a contact manager that lists records and adds new ones from a POST form.

## Why files
Every PHP request starts with empty variables; nothing survives to the next request. To remember data, save it somewhere outside the script: here a JSON file next to the pages (later a database).

```php
$data = json_decode(file_get_contents("items.json"), true); // true: associative arrays
$data["x1"] = ["id" => "x1", "name" => "Lamp"];
file_put_contents("items.json", json_encode($data, JSON_PRETTY_PRINT));
```

> **Pitfall.** Without the second argument `true`, `json_decode` returns `stdClass` objects, accessed with `->` instead of `["..."]`. Mixing the two styles is a common source of errors.

## The layered storage design
| Layer | Role |
|---|---|
| `IFileIO` interface | `load()` and `save($data)` |
| `JsonIO`, `CsvIO`, `SerializeIO` | one format each, all extending an abstract `FileIO` that checks the file is readable and writable |
| `IStorage` interface | `add`, `findById`, `findAll`, `findOne`, `update`, `delete`, plus `findMany`, `updateMany`, `deleteMany` with callbacks |
| `Storage` class | keeps the records in memory, keyed by id |
| `ContactStorage` etc. | one line: which file and which format |

```php
class ContactStorage extends Storage {
  public function __construct() {
    parent::__construct(new JsonIO("contacts.json"));
  }
}
```

> **Idea.** Pages never touch files directly; they ask a storage object. Changing JSON to CSV, or later to a database, changes only the subclass.

## How Storage works
- The constructor loads the whole file into `$this->contents`.
- `add($record)` creates an id with `uniqid()`, stores it in the record too, and puts the record under that key. It returns the id.
- `findAll(["name" => "Ann"])` returns every record whose fields equal the given values; with no argument it returns all.
- `findMany(fn($r) => ...)` filters with any condition.
- The destructor `__destruct()` writes the contents back to the file when the object is destroyed, at the latest at the end of the request.

> **Pitfall.** Because saving happens in the destructor, a script that dies with an error before the end may lose the change, and two objects on the same file overwrite each other's work. Use one storage object per file per request.

> **Note.** The JSON file is an object keyed by id, not a list: `{ "65a1...": { "id": "65a1...", "name": ... } }`. That makes `findById` a direct key lookup.

## Other formats
- CSV: `fgetcsv` reads one row at a time; with the header row and `array_combine($headers, $row)` each row becomes an associative array.
- `serialize`/`unserialize` store any PHP value as text, but the file is only readable by PHP.

## From arrays to objects
Nested JSON (categories, each with products) can be turned into objects with `array_map`:

```php
$categories = array_map(fn($c) => new Category(
  $c["id"], $c["name"],
  array_map(fn($p) => new Product($p["id"], $p["name"], $p["price"]), $c["products"])
), $data["categories"]);
```
A GET parameter `?selected=books` then picks one category; a POST form with checkboxes `items[]` adds the chosen products to a second storage (a shopping bag).

## The contact manager: list and add
- `index.php`: create `ContactStorage`, call `findAll()`, print a table with the name and `implode(", ", $c["emails"])`, and a link to `add.php`.
- `add.php`: a POST form with a name field and three `emails[]` fields.

> **Method.** Post/Redirect/Get: if the form was posted (`count($_POST) > 0`) and is valid, save it and send `header("Location: index.php"); exit();`. If not, fall through and show the form again with the errors.

```php
function validate($post, &$data, &$errors) {
  if (trim($post["name"] ?? "") === "") $errors["name"] = "Name is required";
  else $data["name"] = trim($post["name"]);
  return count($errors) === 0;
}
```
`&$data` and `&$errors` are passed by reference so the function can fill them.

> **Pitfall.** Without the redirect, reloading the list page after a save re-sends the POST and creates a duplicate record. Without `exit` after `header`, the rest of the script still runs.

> **Pitfall.** Saving `$_POST["emails"]` unchecked keeps empty strings (`["a@example.org", "", ""]`) in the file. Filter and validate the array first (done in the next class).

The `add` form uses `novalidate` so the server-side checks can be tested; browser checks such as `required` are a convenience only.

## In one minute
- Request variables vanish; save data to a file to keep it.
- `json_decode($s, true)` and `json_encode($d, JSON_PRETTY_PRINT)` with `file_get_contents`/`file_put_contents`.
- Pages talk to a `Storage` object; a small subclass picks the file and format.
- Records are stored under a `uniqid()` key that is also inside the record.
- `findAll` with field values, `findMany` with a callback; the destructor writes the file.
- Forms: validate into `$data`/`$errors`, then save and redirect (Post/Redirect/Get), then `exit`.
