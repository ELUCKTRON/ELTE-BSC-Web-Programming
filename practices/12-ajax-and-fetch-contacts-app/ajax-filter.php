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

$cs = new ContactStorage();
$contacts = $cs->findMany(function ($c) use ($auth) {
  return $c["user_id"] === $auth->authenticated_user()["id"] &&
    (isset($_GET["name"]) 
      ? (str_contains($c["name"], $_GET["name"])) 
      : true);
});

header("Content-Type: application/json");
echo json_encode($contacts);