<?php
include_once("EmployeeStorage.php");
include_once("ProductStorage.php");
include_once("MyBagStorage.php");

$es = new EmployeeStorage();
$employees = $es->findAll();


$prs = new ProductStorage();
$allproducts = $prs->findAll();

if (isset($allproducts['categories'])) {
  $categoriesData = $allproducts['categories'];
} else {
  $categoriesData = [];  // Fallback to an empty array if not found
}


//print_r($allproducts);
//echo "<br>";
//print_r($categoriesData);

// print_r($categoriesData["electronics"]);

$mybag = new MyBagStorage();

class Product{

  public $id,$name,$price,$description;
  public function __construct($id,$name,$price,$description)
  {
    $this->id = $id;
    $this->name = $name;
    $this->price = $price;
    $this->description = $description;
  }
}

class Category{

  public $id,$name,$products;
  public function __construct($id,$name,$products)
  {
    $this->id = $id;
    $this->name = $name;
    $this->products = $products;

  }
}

$categories = []; // Array to store the created Category objects

foreach ($categoriesData as $categoryData) {
    // Create Product objects for each product in the category
    $products = array_map(function ($productData) {
        return new Product(
            $productData['id'],
            $productData['name'],
            $productData['price'],
            $productData['description']
        );
    }, $categoryData['products']);

    // Create a Category object with the products array
    $category = new Category(
        $categoryData['id'],
        $categoryData['name'],
        $products
    );

    // Store the created Category object
    $categories[] = $category;
}


// Filter the selected category based on the GET parameter 'selected'
$selected = (isset($_GET["selected"])) ? array_values(array_filter($categories, function ($cat) {
  return $cat->id === $_GET["selected"];
})) : [];




// Ensure the selected category exists before accessing its products
$selectedCategory = !empty($selected) ? $selected[0] : null;



if (isset($_POST["items"])) {
  $itemIds = $_POST["items"];

  foreach ($itemIds as $id) {
      foreach ($categories as $cat) {
          foreach ($cat->products as $product) {
              if ($id == $product->id) {
                  // Create a new instance of Product to avoid modifying the original product
                  $productCopy = new Product(
                      $product->id,
                      $product->name,
                      $product->price,
                      $product->description
                  );

                  // Add the copied product to the bag
                  $mybag->add($productCopy);
              }
          }
      }
  }
}






// // Map the JSON data to Category and Product objects IF JSON HAD object straight inside
// $categories = [];
// foreach ($categoriesData as $key => $categoryData) {
//     // Create Product objects for each product in the category
//     $products = array_map(function ($productData) {
//         return new Product(
//             $productData['id'],
//             $productData['name'],
//             $productData['price'],
//             $productData['description']
//         );
//     }, $categoryData['products']);

//     // Create a Category object with the products array
//     $category = new Category(
//         $categoryData['id'],
//         $categoryData['name'],
//         $products
//     );

//     // Store the created Category object
//     $categories[] = $category;
// }



?>




<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>3</title>
</head>
<body>

<h1>CSV EMPLOYEES</h1>
<table>
<?php
foreach ($employees as $employee) {
  echo "<tr>";
  echo "<td>" . htmlspecialchars($employee['Name']) . "</td>";
  echo "<td>" . htmlspecialchars($employee['Position']) . "</td>";
  echo "<td>" . htmlspecialchars($employee['Department']) . "</td>";
  echo "<td>" . htmlspecialchars($employee['Salary']) . "</td>";
  echo "</tr>";
}
?>
</table>


<h1>JSON Product</h1>

<form action="" method="get">
<select name="selected"  >
<?php foreach ($categories as $catagory) : ?>
  <option value="<?=$catagory->id?>" ><?=$catagory->name?></option>
<?php endforeach?>
</select>
<button>search</button>
</form>

<?php if ($selectedCategory): ?>
    <h2>Products in <?= htmlspecialchars($selectedCategory->name) ?></h2>
    <form action="" method="post">
        <table>
            <?php foreach ($selectedCategory->products as $product): ?>
                <tr>
                    <td><?= htmlspecialchars($product->name) ?></td>
                    <td><?= htmlspecialchars($product->description) ?></td>
                    <td>$<?= htmlspecialchars($product->price) ?></td>
                    <td> <input type="checkbox" name="items[]" value="<?=$product->id?>"> </td>
                </tr>
            <?php endforeach; ?>
        </table>
        <button>save</button>
    </form>
<?php endif; ?>





</body>
</html>
