<?php
// Valid:
// http://localhost:3000/03/index.php?color=fe53f2
// 
// Invalid:
// http://localhost:3000/03/index.php?
// http://localhost:3000/03/index.php?color=
// http://localhost:3000/03/index.php?color=red
print_r($_GET);
// input
$color = "#aaaaaa";
if (isset($_GET["color"])) {
  // if ($_GET["color"] !== "") {
    $re = '/^#[0-9a-fA-F]{6}$/';
    $str = $_GET["color"];
    if (preg_match($re, $str, $matches, PREG_OFFSET_CAPTURE, 0) === 1) {
      $color = $_GET["color"];
    }
  // }
}
// processing
// output
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    body {
      background-color: <?= $color ?>;
    }
  </style>
</head>
<body>
  <h1>Background color</h1>
  <form action="" method="get">
    <input type="color" name="color" 
      value="<?= $color ?>" 
    >
    <button>Set color</button>
  </form>
  <a href="?color=ff0000">Red</a>
  <a href="?color=00ff00">Green</a>
</body>
</html>