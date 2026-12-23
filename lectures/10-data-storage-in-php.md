# 10 - Data Storage in PHP

> Summary of lecture 10 of Web Programming. Not official material.

A PHP script starts with every request and forgets everything at its end. Data that must survive goes into a file or a database. In this course files are used.

## File or database
| File | Database |
|---|---|
| always there, nothing to install | needs a server program |
| easy to read for people | typed data, relations |
| the whole file is read and written | searches and changes single records |
| weak when many users write | made for many users |

## Reading and writing files
| Task | Function |
|---|---|
| whole file as a text | `file_get_contents($name)` |
| each line as an element | `file($name, FILE_IGNORE_NEW_LINES)` |
| write a text | `file_put_contents($name, $text)` |
| step by step | `fopen`, `fgets`, `fputs`, `feof`, `fclose` |
| table with separators | `fgetcsv`, `fputcsv` |
| other | `is_file`, `unlink` (delete), `rename`, `mkdir`, `scandir` |

An error returns `false` and gives a warning. `@` before the call hides the warning; the return value must then be tested.

> **Example (one record per line, separated by tabs).** Write with `fputcsv($f, $film, "\t")`, then read:

```
$films = [];
$f = @fopen('films.txt', 'r');
if (!$f) die('File not found');
while (($row = fgetcsv($f, 0, "\t")) !== false) {
  $films[] = ['title' => $row[0], 'year' => (int)$row[1]];
}
fclose($f);
```

A fixed text format is right if other programs or people use the file. If only this application reads it, the next way is much shorter.

## Storing data structures
> **Definition (serialization).** Turning a data structure into a text from which it can be built again.

| | `json_encode`, `json_decode` | `serialize`, `unserialize` |
|---|---|---|
| format | JSON, known everywhere | only PHP |
| readable | yes | hardly |
| PHP objects | lose their class | keep their class |

> **Mistake.** `json_decode($text)` gives objects. For arrays write `json_decode($text, true)`.

```
function load(string $file, array $default = []): array {
  $text = @file_get_contents($file);
  return $text === false ? $default : json_decode($text, true);
}
function save(string $file, array $data): void {
  file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT), LOCK_EX);
}

$films = load('films.json');
$films[] = ['title' => 'Up', 'year' => 2009];
save('films.json', $films);
```

> **Warning.** Never call `unserialize` on data from a user: it can create objects and run code.

## Two users at the same time
Two requests can read the same file, both add something, and the second one overwrites the change of the first.

- `flock($f, LOCK_SH)` for reading: many readers are allowed together.
- `flock($f, LOCK_EX)` for writing: only one at a time.
- `LOCK_UN` frees the file again.

> **Pitfall.** `LOCK_EX` in `file_put_contents` protects only the moment of writing, not the time between reading and writing. And `fopen($name, 'w')` empties the file before the lock is there; open with `'c+'` if the content matters.

## Hiding the storage
The pages should say *what* they need, not *how* it is stored. The lecture builds this in three layers:

| Layer | Task |
|---|---|
| `JsonIO`, `SerializeIO` | load and save one file |
| `Storage` | operations on records, each with a unique `id` |
| `FilmStorage extends Storage` | questions of this application |

A record is stored under its `id`, so it is found without a search. The operations are CRUD: create, read, update, delete.

```
$films = new FilmStorage();
$id = $films->add(['title' => 'Up', 'year' => 2009]);
$films->findById($id);
$films->findAll(['year' => 2009]);
$films->findMany(fn($f) => $f['year'] > 2000);
$films->update($id, ['id' => $id, 'title' => 'Up', 'year' => 2010]);
$films->delete($id);
```

`Storage` loads the file in its constructor and saves it in its destructor, that is at the end of the script.

> **Why it is worth it.** Changing from JSON to a database needs one new class. No page changes.

> **Pitfall.** In JSON the number 2004 and the text `"2004"` are different, and form data is always text. Convert with `(int)` before saving and before comparing with `===`.

## In one minute
- Variables live for one request; files keep data.
- Fixed format: `file`, `fgetcsv`. Own data: JSON.
- `json_decode($text, true)` for arrays.
- Lock while writing; files are weak with many writers.
- Records under unique ids, CRUD in a `Storage` class.
- A class for each kind of data gives the pages simple questions to ask.
