<?php
// http://localhost:3000/04/?b=
// http://localhost:3000/04/?a=&b=
// http://localhost:3000/04/?a=one&b=
print_r($_GET);



$errors = [];

if (count($_GET) > 0) {
  // validation and input
  if (!isset($_GET["a"])) {
    $errors[] = "a is missing!";
  }
  else if (trim($_GET["a"]) === "") {
    $errors[] = "a is empty!";
  }
  else if (filter_var($_GET["a"], FILTER_VALIDATE_FLOAT) === false) {
    $errors[] = "a is not a number!";
  }
  else {
    $a = (float)$_GET["a"];
    if ($a === 0.0) {
      $errors[] = "a cannot be 0!";
    }
  }

  if (!isset($_GET["b"])) {
    $errors[] = "b is missing!";
  }
  else if (trim($_GET["b"]) === "") {
    $errors[] = "b is empty!";
  }
  else if (filter_var($_GET["b"], FILTER_VALIDATE_FLOAT) === false) {
    $errors[] = "b is not a number!";
  }
  else {
    $b = (float)$_GET["b"];
  }

  if (count($errors) === 0) {
    $x = -$b / $a;
  }
}
// input
// processing
// output
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <h1>ax+b=0 solver</h1>

  <ul>
    <?php foreach($errors as $error) : ?>
      <li><?= $error ?></li>
    <?php endforeach ?>
  </ul>

  <form action="">
    a = <input type="text" name="a" value="<?= $_GET["a"] ?? "" ?>"> <br>
    b = <input type="text" name="b" value="<?= $_GET["b"] ?? "" ?>"> <br>
    <button>Calculate</button>
  </form>
      
  <?php if (isset($x)) : ?>
    <p>
      x = <?= $x ?>
    </p>
  <?php endif ?>

</body>
</html>
