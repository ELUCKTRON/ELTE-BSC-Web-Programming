<?php
$data = [
  [
    "y" => 10,
    "width" => 40,
    "color" => "red"
  ],
  [
    "y" => 30,
    "width" => 50,
    "color" => "lime"
  ],
  [
    "y" => 50,
    "width" => 20,
    "color" => "aqua"
  ],
  [
    "y" => 70,
    "width" => 60,
    "color" => "orange"
  ],
];

function Fib($n){
  if($n <= 0){
    return 0;
  }

  if ( $n === 1) {
    return 1;
   }
  elseif ($n === 2)
   {
     return 1;
     }
  else {
    return Fib($n-1) + Fib($n-2);
  }
};


$errors = [];
$fibResult = -1;

//print_r($_GET["n"]);

if (!isset($_GET["n"])) {
  $errors[] = "n is missing!";
}
else if (trim($_GET["n"]) === "") {
  $errors[] = "n is empty!";
}
else if (filter_var($_GET["n"], FILTER_VALIDATE_INT) === false) {
  $errors[] = "n is not a number!";
}
else {
  $temp = (int)$_GET["n"];
  $fibResult = Fib($temp);
}


$errors2 = [];
$expiryDate = -1;
$result = "";


if (!isset($_POST["date"])) {
  $errors2[] = "date is missing!";
}
else if (trim($_POST["date"]) === "") {
  $errors2[] = "date is empty!";
}
else if (strtotime(trim($_POST["date"])) === false) {
  $errors2[] = "date is not formated to date!";
}
else if ( strtotime($_POST["date"]) > time() ) {
  $errors2[] = "date is newer than current date !";
}
else {
  $issued = strtotime($_POST["date"]);
  $expiryDate = strtotime( "+10 years" , $issued );

  if($expiryDate < time()){
    $result  = "EXPIRED";
  }else {
    $result = date("Y-m-d",$expiryDate);
  }

}



?>




<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>practice 2 </title>
</head>
<body>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="200" height="150" >
  <!-- <rect width="40" height="15" x="10" y="10" fill="red" />
  <rect width="50" height="15" x="10" y="30" fill="lime" />
  <rect width="20" height="15" x="10" y="50" fill="aqua" />
  <rect width="60" height="15" x="10" y="70" fill="orange" /> -->
  <?php foreach ($data as $d) :?>
    <rect width="<?=$d["width"]?>" height="15" x="10" y="<?=$d["y"]?>" fill="<?=$d["color"]?>" />
  <?php endforeach?>

</svg>


<p> <?= (count($errors) === 0 )? $fibResult : "" ;  ?>  </p>


<form action="" method="post" >
  Date of issue:
  <input type="date" name="date">
  <button type="submit">Send</button>
  <span><?=implode($errors2)?></span>
</form>

<?php

if(count($errors2) === 0 ){
  echo "<h1>{$result}</h1>";
}

?>


</body>
</html>
