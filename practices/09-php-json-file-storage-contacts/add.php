<?php
include_once("contactstorage.php");

// $_POST["email"] = [];
// $_POST["email"][]="b";
// $_POST["email"][]="c";
// $_POST["email"][]="d";
print_r($_POST);

// functions
function validate($post, &$data, &$errors) {
  $data = $post;
  // Check
  if (!isset($post["name"])) {
    $errors["name"] = "Name is not set!";
  }
  else if (trim($post["name"]) === "") {
    $errors["name"] = "Name is empty!";
  }
  else {
    $data["name"] = $post["name"];
  }
  // emails check

  

  return count($errors) === 0;
}
// main
$data = [];
$errors = [];
if (count($_POST) > 0) {
  if (validate($_POST, $data, $errors)) {
    // Reading input: $data
    $name = $data["name"];
    $emails = $data["email"];
    // Processing
    $cs = new ContactStorage();
    $cs->add([
      "name" => $name,
      "emails" => $emails,
    ]);
    header("Location: index.php");
    exit();
  }
}
?>
<!-- output -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    input + span {
      font-size: smaller;
      color: red;
      display: block;
    }
  </style>
</head>
<body>
  <h1>Contact manager</h1>
  <h2>New contact</h2>

  <form action="" method="post" novalidate>
    Name: <input type="text" name="name" required>
    <?php if (isset($errors["name"])) : ?>
      <span><?= $errors["name"] ?></span>
    <?php endif ?>
    <br>
    Emails: <br>
    <input type="email" name="email[]" required> <br>
    <input type="email" name="email[]"> <br>
    <input type="email" name="email[]"> <br>
    <button>Save contact</button>
  </form>
</body>
</html>
