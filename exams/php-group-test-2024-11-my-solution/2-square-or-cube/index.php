<?php

$operation ="";
$number = "";
$result = "";

$errors = [];

if (count($_GET) > 0) {
  // validation and input
  if (!isset($_GET["number"])) {
    $errors[] = "number is missing!";
  }
  else if (trim($_GET["number"]) === "") {
    $errors[] = "number is empty!";
  }
  else if (filter_var($_GET["number"], FILTER_VALIDATE_INT) === false) {
    $errors[] = "number is not a int!";
  }
  else {
    $number = (int)$_GET["number"];

  }

  if (!isset($_GET["operation"])) {
    $errors[] = "operation is missing!";
  }
  else if (trim($_GET["operation"]) === "") {
    $errors[] = "operation is empty!";
  }
  else {
    $operation = $_GET["operation"];
    if( !($operation === "square" || $operation === "cube" )){
        $errors[] = "invalid operation";
    }

  }

  if (count($errors) === 0) {
    $result = ($operation === "square")? ($number * $number) : ($number * $number * $number)  ;
  }
}






?>



<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/elte-fi/www-assets@19.10.16/styles/mdss.min.css">
    <title>PHP group test</title>
</head>
<body>
    <h1>Simple calculation</h1>
    <form action=""  novalidate>
        <label for="i1">Number:</label>
        <input type="text" id="i1" name="number">
        <br>
        <label for="i2">Operation:</label>
        <input type="text" id="i2" name="operation" >
        <br>
        <button type="submit">Calculate</button>
    </form>

    <h2>Errors</h2>
    <ul>
        <?php foreach ($errors as $error) : ?>
        <li><?=$error?></li>
        <?php endforeach?>
    </ul>

    <h2>Result</h2>
    <?php if ($result !== "") : ?>
    The <b><?=$operation?></b> of <b><?=$number?></b> is <b><?=$result?></b>.
    <?php endif?>
</body>
</html>
