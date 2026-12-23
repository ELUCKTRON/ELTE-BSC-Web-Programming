<?php
include_once("contactstorage.php");
include_once("userstorage.php");
include_once("utils.php");
include_once("auth.php");

session_start();
// print_r($_SESSION);

$auth = new Auth(new UserStorage());
if (!$auth->is_authenticated()) {
  redirect("login.php");
}

// $_POST["email"] = [];
// $_POST["email"][]="b";
// $_POST["email"][]="c";
// $_POST["email"][]="d";
// print_r($_POST);   // output here stops the redirect after saving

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
    $data["name"] = htmlentities(trim($post["name"]));
  }
  // emails check
  if (!isset($post["emails"])) {
    $errors["emails"] = "Emails are not set!";
  }
  else if (!is_array($post["emails"])) {
    $errors["emails"] = "Emails are not in an array!";
  }
  else {
    $notemptyemails = array_filter($post["emails"], function ($email) {
      return trim($email) !== "";
    });
    if (count($notemptyemails)===0) {
      $errors["emails"] = "At least one email is required!";
    }
    else {
      $validemails = array_filter($notemptyemails, function($email) {
        return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
      });
      if (count($notemptyemails)!==count($validemails)) {
        $errors["emails"] = "There are some invalid email addresses!";
      } else {
        $data["emails"] = array_values($validemails);
      }
    }
  }

  return count($errors) === 0;
}
// main
$data = [];
$errors = [];
if (count($_POST) > 0) {
  if (validate($_POST, $data, $errors)) {
    // Reading input: $data
    $name = $data["name"];
    $emails = $data["emails"];
    // Processing
    $cs = new ContactStorage();
    $cs->add([
      "name" => $name,
      "emails" => $emails,
      // "user_id" => $auth->authenticated_user()["id"],
      "user_id" => $_SESSION["user"]["id"],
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
    Name: <input type="text" name="name" required
      value="<?= $_POST["name"] ?? "" ?>"
    > 
    <?php if (isset($errors["name"])) : ?>
      <span><?= $errors["name"] ?></span>
    <?php endif ?>
    <br>
    Emails: <br>
    <input type="email" name="emails[]" required
      value="<?= $_POST["emails"][0] ?? "" ?>"
    > <br>
    <input type="email" name="emails[]"
      value="<?= $_POST["emails"][1] ?? "" ?>"
    > <br>
    <input type="email" name="emails[]"
      value="<?= $_POST["emails"][2] ?? "" ?>"
    > <br>
    <?php if (isset($errors["emails"])) : ?>
      <span><?= $errors["emails"] ?></span>
    <?php endif ?>
    <br>
    <button>Save contact</button>
  </form>
</body>
</html>