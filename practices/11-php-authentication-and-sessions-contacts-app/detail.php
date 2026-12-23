<?php
include_once("contactstorage.php");

if (!isset($_GET["id"])) {
  // die("No id!");
  header("Location: index.php");
  exit();
}
$id = $_GET["id"];
$cs = new ContactStorage();
$contact = $cs->findById($id);
if (!$contact) {
  header("Location: index.php");
  exit();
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