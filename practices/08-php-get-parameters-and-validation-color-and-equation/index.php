<?php
//input
//pr
//output

//valid
//http:localhost:3000/index.php/?color=fe53f2

//invalid
//http://localhost:3000/index.php/?color=blue
//http:localhost:3000/index.php/?
//http:localhost:3000/index.php/?color=

print_r($_GET);

$color = "aaaaaa";



if(isset($_GET["color"]) && $_GET["color"] != "" ) {

  $re = '/^#[0-9a-fA-F]{6}$/';
  $str = $_GET["color"];

  if(preg_match($re, $str, $matches, PREG_OFFSET_CAPTURE, 0) == 1) {

    $color = $_GET["color"];
  }
}

$result = "no answer";
$error = [];

  if (!isset($_GET["a"]) && !isset($_GET["b"])) {
    // the equation form was not sent yet, nothing to check
  }elseif (!isset($_GET["a"])) {
    $error[] = "a is not set";
  }elseif (trim($_GET["a"]) === "" ) {
    $error[] = "a is empty";
  }elseif (filter_var($_GET["a"],FILTER_VALIDATE_FLOAT) === false ) {
    $error[] = "a is not a number";
  }elseif (!isset($_GET["b"])) {
    $error[] = "b is not set";
  }elseif (trim($_GET["b"]) === "" ) {
    $error[] = "b is empty";
  }elseif (filter_var($_GET["b"],FILTER_VALIDATE_FLOAT) === false ) {
    $error[] = "b is not a number";
  }
  else {
    $a = (float) $_GET["a"];
    if ($a === 0.0) {
      $error[] = "a cannot be 0";
    }
  }


?>


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>

<style>

body{
  background-color: <?= $color ?>
}

</style>

</head>
<body>
<h1> back ground color</h1>

<form action="" method="get">
  <input type="text" name="color">
  <input type="color" name="color" value="<?=$color?>">
  <button type="submit">Set Color</button>
</form>

<a href="index.php?color=ff0000">red</a>
<a href="?ff0020">blue</a>
<a href="?ff1130">green</a>


<h1> ax + b = c  Solver</h1>
<br>
<label>resul is : </label>
<h1></h1>
<br>
<form action="" method="get">
  a = <input type="text" name="a" value="<?= $_GET["a"] ?? ""?>"> <br>
  b =<input type="text" name="b" value="<?= $_GET["b"] ?? ""?>"> <br>
  <button>result</button>
</form>
<h1><?= implode(", ", $error) /* $error is an array */ ?></h1>

</body>
</html>
