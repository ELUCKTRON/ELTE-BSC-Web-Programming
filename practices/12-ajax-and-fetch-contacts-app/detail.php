<?php
include_once("contactstorage.php");
include_once("userstorage.php");
include_once("utils.php");
include_once("auth.php");

session_start();

$auth = new Auth(new UserStorage());
if (!$auth->is_authenticated()) {
  redirect("login.php");
}

if (!isset($_GET["id"])) {
  // die("No id!");
  redirect("Location: index.php");
}
$id = $_GET["id"];
$cs = new ContactStorage();
$contact = $cs->findById($id);
if (!$contact) {
  redirect("Location: index.php");
}
if ($contact["user_id"] !== $auth->authenticated_user()["id"]) {
  // die("you are not allowed to see this record");
  redirect("index.php");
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
  <h1>Contact manager</h1>
  <h2>Detail page</h2>
  <dl>
    <dt>Name</dt>
    <dd><?= $contact["name"] ?></dd>
    <dt>Emails</dt>
    <dd><?= implode(",<br>", $contact["emails"]) ?></dd>
  </dl>
  <a href="edit.php?id=<?= $contact["id"] ?>">Edit</a>
  <form action="delete.php" method="post">
    <button name="id" value="<?= $contact["id"] ?>">Delete</button>
  </form>
</body>
</html>