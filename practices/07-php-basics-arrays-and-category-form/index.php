<?php

$arr1 = [4,5,6];
print_r($arr1);
$arr1[] = 10;
print_r($arr1);

$arr2 = [
  "key1" => "value1",
  "key2" => "value2",
];

$catagories = [
  "8" => "Drama",
  "4" => "Action",
  "5" => "Comedy",
];

print_r($catagories["8"]);

$result = $_GET["catagory"] ?? "nothing";

?>


<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Groupe task example 3</title>
  </head>
  <body>






    <form action="">
    <select name="catagory">
      <option value="8">Drama</option>

      <option value="4">Action</option>

      <option value="8">Comedy</option>


    </select>
    <button>Send</button>

    </form>

  </body>
</html>
