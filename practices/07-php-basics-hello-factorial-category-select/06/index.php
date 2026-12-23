<?php
/*
$arr1 = [5, 4, 8];
// print_r($arr1);
$arr1[] = 10;
// print_r($arr1);
foreach($arr1 as $value) {
  echo $value;
}
$arr2 = [
  "key1" => "value1",
  "key2" => "value2",
  "key3" => "value3",
];
// print_r($arr2);
foreach($arr2 as $key => $value) {
  echo $key;
  echo $value;
}
*/
/*
const o = {
  key1: "value1",
  key2: "value2",
  key3: "value3",
}
*/
// input
$categories = [
  "8" => "Drama",
  "4" => "Action",
  "5" => "Comedy",
  "6" => "Thriller",
];
/*
$categories = [
  [
    "id" => 8,
    "category" => "Drama",
  ],
  [cd
    "id" => 8,
    "category" => "Drama",
  ],
  [
    "id" => 8,
    "category" => "Drama",
  ],
];
*/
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
  <form action="">
    <select name="category">
      <?php foreach($categories as $id => $cat) : ?>
        <option value="<?= $id ?>">
          <?= $cat ?>
        </option>;
      <?php endforeach ?>
    </select>
    <button>Send</button>
  </form>
</body>
</html>
