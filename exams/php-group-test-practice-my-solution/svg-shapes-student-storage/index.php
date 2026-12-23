<?php
include_once("StudentStorage.php");


$shapes = [
  [
    'type'    => 'rect',
    'params'  => [
      'x' => 0,
      'y' => 0,
      'width' => 50,
      'height' => 50,
      'rx' => 10,
    ]
  ],
  [
    'type'    => 'line',
    'params'  => [
      'x1' => 60,
      'y1' => 100,
      'x2' => 80,
      'y2' => 120,
      'stroke' => 'red',
    ]
  ],
  [
    'type'    => 'line',
    'params'  => [
      'x1' => 80,
      'y1' => 120,
      'x2' => 150,
      'y2' => 50,
      'stroke' => 'red',
    ]
  ],
  [
    'type'    => 'circle',
    'params'  => [
      'cx' => 150,
      'cy' => 100,
      'r' => 20,
    ]
  ],
];


$students = [
  ['name' => 'Student1', 'age' => 20],
  ['name' => 'Student2', 'age' => 10],
  ['name' => 'Student3', 'age' => 30],
  ['name' => 'Student4', 'age' => 20],
  ['name' => 'Student5', 'age' => 10],
];

$listStudent = [];

foreach ($students as $st) {
  $listStudent[] = "{$st['name']} ({$st['age']})";
};


$mylist = $students ;

if(isset($_GET["age"])){
   $age = trim( $_GET["age"] );
  if( $age != "" && (filter_var($_GET["age"],FILTER_VALIDATE_INT) !== false)){
      $age =  (int)$age;
      if($age > 0 ){
        $mylist = array_filter($students,function($student) use($age){
          return ($student["age"] === $age  )? $student : null ;
        });
      }
  }
}

$studentAge = -1;
$StudentName = "nothing";


$errors = [];

if (count($_POST) > 0) {

  // validation and input
  if (!isset($_POST["age"])) {
    $errors[] = "age is missing!";
  }
  else if (trim($_POST["age"]) === "") {
    $errors[] = "age is empty!";
  }
  else if (filter_var($_POST["age"], FILTER_VALIDATE_INT) === false) {
    $errors[] = "age is not a number!";
  }
  else {
    $studentAge = (int)$_POST["age"];
    if ($studentAge <= 0) {
      $errors[] = "age cannot be less or equal to 0!";
    }
  }

  if (!isset($_POST["name"])) {
    $errors[] = "name is missing!";
  }
  else if (trim($_POST["name"]) === "") {
    $errors[] = "name is empty!";
  }
  else if (filter_var($_POST["name"], FILTER_VALIDATE_FLOAT) !== false) {
    $errors[] = "name is not a string!";
  }
  else {
    $StudentName = (string)$_POST["name"];
  }
}else{ $errors[] = "please type the name and age";}

class Student
{
  public $id;
  public $name,$age;

  public function __construct($name,$age)
  {
    $this->name = $name;
    $this->age = $age;
  }

}

$studentStorage = new StudentStorage();

print_r(count($errors));

if(count($errors) === 0 ){

  $studentStorage->add( new Student($StudentName,$studentAge) );
}




?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>

<h1>SVG</h1>
<svg width="200px" height="200px" xmlns="http://www.w3.org/2000/svg">
  <!-- <rect x="0" y="0" width="100" height="100" rx="15" />
  <line x1="100" y1="100" x2="150" y2="50" stroke="black" />
  <circle cx="150" cy="150" r="50" /> -->
  <?php foreach ($shapes as $shape) : ?>
  <<?=$shape["type"]?> <?php foreach ($shape["params"] as $key => $value) {
   echo ("$key=$value");
   echo " ";
  }?> />
  <?php endforeach?>
</svg>
<br>

<?=print_r($listStudent)?>

<table>
  <?php foreach ($mylist as $student) : ?>
  <tr>
    <td>
      <?=$student["name"]?>
    </td>
    <td>
      <?=$student["age"]?>
    </td>
  </tr>
  <?php endforeach ?>
</table>

<br>


<h1>New student</h1>
<form action="" method="post" novalidate>
  Name: <input type="text" name="name" required /> <br>
  Age: <input type="text" name="age" required /> <br>
  <button type="submit">Add student</button>
  <span><?=implode(", ",$errors)?></span>
</form>

</body>
</html>
