<?php
/*
Create (add)
Read (many - listing, one - detail)
Update (edit)
Delete (delete)
*/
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

$cs = new ContactStorage();
$contacts = $cs->findAll();
// print_r($contacts);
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
  <h2>Contacts</h2>
  Hello, <?= $auth->authenticated_user()["fullname"] ?>! <br>
  <a href="logout.php">Logout</a> <br>
  <a href="add.php">Add new contact...</a>
  <table>
    <tr>
      <th>Name</th>
      <th>Emails</th>
    </tr>
    <?php foreach($contacts as $c) : ?>
      <tr>
        <td>
          <a href="detail.php?id=<?= $c["id"] ?>">
            <?= $c["name"] ?>
          </a>
        </td>
        <td><?= implode(", ", $c["emails"]) ?></td>
      </tr>
    <?php endforeach ?>

  </table>
</body>
</html>