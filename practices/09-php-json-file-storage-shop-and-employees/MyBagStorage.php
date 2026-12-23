<?php
include_once("storage.php");

class MyBagStorage extends Storage {
  public function __construct() {
    parent::__construct(new JsonIO('mybag.json'));
  }

  

}
