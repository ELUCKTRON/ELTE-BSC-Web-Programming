<?php
// business logic
function factorial($n) {
  $f = 1;
  for ($i = 2; $i <= $n; $i++) {
    $f *= $i;
  }
  return $f;
}

// input
// processing
$fact = factorial(5);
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
  <div><?= $fact ?></div>
</body>
</html>
