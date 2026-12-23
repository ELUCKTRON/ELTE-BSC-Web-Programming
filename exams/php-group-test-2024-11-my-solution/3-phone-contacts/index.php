<?php


include_once("contactstorage.php");
class Student
{
  public $id;
  public $name,$number;

  public function __construct($name,$number)
  {
    $this->name = $name;
    $this->number = $number;
  }
}

$cs = new ContactStorage();

if( count($_POST) > 0){

  $fullname = $_POST["fullname"];

  $code = $_POST["country_code"];

  $postNumber = $_POST["phone_number"];

  $realNumber = "{$code}{$postNumber}";

  $cs->add( new Student($fullname,$realNumber) );
  header("location:3-phone-contacts");
  exit();


}

$list = $cs->findAll();








?>



<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PHP group test</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/elte-fi/www-assets@19.10.16/styles/mdss.min.css">
</head>
<body>
  <h1>Personal informations</h1>
  <form action="" method="post">
    Full name: <input type="text" name="fullname" required placeholder="Name"> <br>
    Phone:
    <select name="country_code" required>
      <option value="+43">Austria</option>
      <option value="+36">Hungary</option>
    </select>
    <input type="text" name="phone_number"  required minlength="8" pattern="[\d\-\/]{8,}" placeholder="3012345678">
    <br>
    <button type="submit">Save information</button>
  </form>

  <ul>
    <?php foreach ($list as $student) :?>
      <li><?=$student["name"]?> (<?=$student["number"]?>)</li>
    <?php endforeach?>
    <!-- <li>John Doe (+43123456789)</li>
    <li>Jack Doe (+36123456789)</li> -->
  </ul>

</body>
</html>
