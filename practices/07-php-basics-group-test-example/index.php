<?php
$myname = "saeed";

$errorMessages = [
  "Error: Invalid username or password.",
  "Warning: Your session is about to expire.",
  "Error: You must fill out all required fields.",
  "Notice: Password must be at least 8 characters.",
  "Error: Unable to connect to the database.",
  "Warning: You do not have permission to access this page."
];

$errorMessages[] = "one more";


$categories = [
  "8" => "Drama",
  "4" => "Action",
  "5" => "Comedy",
  "6" => "Thriller",
];

$movieId = isset($_GET["movie"]) ? $_GET["movie"] : "0" ;

$items = [
  23 => "Pendrive",
  45 => "Mouse",
  12 => "Keyboard",
  67 => "Monitor",
  89 => "External Hard Drive"
];

$mychecked = isset($_GET["checked"]) ? implode(", ",$_GET["checked"]) : "0" ;

  class Student{
    public $name,$id,$age,$sex;

    public function __construct($name,$id,$age,$sex)
    {
        $this->name=$name;
        $this->id=$id;
        $this->age=$age;
        $this->sex=$sex;
    }

  }

  $students = [
    new Student("Alice", "S101", 20, "Female"),
    new Student("Bob", "S102", 22, "Male"),
    new Student("Charlie", "S103", 19, "Male"),
    new Student("Diana", "S104", 21, "Female"),
    new Student("Eve", "S105", 30, "Female"),
    new Student("Frank", "S106", 22, "Male"),
    new Student("Grace", "S107", 20, "Female")
];

function oldestStudent($students){

  if(isset($students) &&  count($students) > 0 ){
    $oldest = $students[0];
    $maxAge = $oldest->age;
    foreach ($students as $student) {
      if($maxAge < $student->age) {
        $maxAge = $student->age;
        $oldest = $student;
      }
    }
    return $oldest;

  }

}

function coloring($student){

  if(isset($student)){
    if($student->sex === "Female"){
      return "red";
    }
    else {
      return "blue";
    }

  }
}

?>


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>practice</title>
</head>
<body>

<h1>Hello <?= $myname ?></h1>
<br>
<?= date('l jS \of F Y h:i:s A') ?>
<br>

<!-- <?php for ( $i = 6 ; $i > 0 ; $i-- ) { ?>
  <h<?= $i ?>>Hello world</h<?= $i ?>>
<?php }?>

<?php for ($i = 1; $i <= 10; $i++) : ?>
  <p style="font-size: <?= $i * 10 ?>px;">Hello world!</p>
<?php endfor ?> -->
<ul>
<?php foreach ( $errorMessages as $message ) : ?>
 <li><?=$message?></li>
<?php endforeach ?>
</ul>

<form action="" method="get">
<select name="movie">
  <?php foreach ($categories as $key => $value) : ?>
    <option value="<?= $key ?>" ><?=$value?></option>
  <?php endforeach ?>
</select>
<button>movie</button>
<span><?=$movieId?></span>
</form>

<form action="" method="get">
<?php foreach ($items as $key => $value) : ?>
<input type="checkbox" value="<?=$key?>" name="checked[]" > <?=$value?> <br>
<?php endforeach?>
<button>movie</button>
<span><?=$mychecked?></span>
</form>


<table>
  <?php foreach ($students as $student) : ?>
    <tr>
    <td><?=$student->name?></td>
    <td><?=$student->age?></td>
    <td style="background-color: <?=coloring($student)?>;" ><?=$student->sex?></td>
    <td ><?=$student->id?></td>
  </tr>
  <?php endforeach?>

</table>

oldest : <h1><?= oldestStudent($students)->name ?> </h1>
girls : <h1> <?= implode(", ", array_map(function ($s) { return $s->name;},array_filter($students,function($student) { return $student->sex === "Female";  } ) ) )  ?>  </h1>





</body>
</html>
