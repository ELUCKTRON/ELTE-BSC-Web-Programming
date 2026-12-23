/* -------------------------------
   PHP Comprehensive Guide
   From Basics to Advanced
--------------------------------- */

<?php
//   php -S localhost:3000
// 1. Basic Syntax
$name = "John";  // Variable declaration
echo "Hello, $name!"; // Print statement

// 2. Data Types
$string = "Hello";      // String
$integer = 42;           // Integer
$float = 3.14;           // Float
$boolean = true;         // Boolean
$array = [1, 2, 3];      // Array
$nullValue = null;       // Null

// 3. Functions
function greet($name) {
    return "Hello, $name!";
}
echo greet("World");

// Arrow Functions (PHP 7.4+)
$sum = fn($a, $b) => $a + $b;
echo $sum(5, 3);

/* 4. Conditionals */
$age = 20;
if ($age >= 18) {
    echo "You are an adult.";
} else {
    echo "You are a minor.";
}

/* 5. Loops */
// For loop
for ($i = 0; $i < 5; $i++) {
    echo $i;
}

// While loop
$i = 0;
while ($i < 5) {
    echo $i;
    $i++;
}

// Foreach loop
$colors = ["red", "green", "blue"];
foreach ($colors as $color) {
    echo $color;
}

/* 6. Arrays */
$numbers = [1, 2, 3, 4, 5];

// Map
$squares = array_map(fn($num) => $num * $num, $numbers);
print_r($squares);

// Filter
$evens = array_filter($numbers, fn($num) => $num % 2 === 0);
print_r($evens);

// Reduce
$sum = array_reduce($numbers, fn($acc, $num) => $acc + $num, 0);
echo $sum;

/* 7. Associative Arrays */
$person = ["name" => "John", "age" => 30];
echo $person["name"];

/* 8. Sorting */
$people = [
    ["name" => "Alice", "age" => 30],
    ["name" => "Bob", "age" => 20]
];

// Sort by age
usort($people, fn($a, $b) => $a['age'] <=> $b['age']);
print_r($people);

/* 9. Classes and Objects */
class Person {
    public $name;
    public $age;

    public function __construct($name, $age) {
        $this->name = $name;
        $this->age = $age;
    }

    public function greet() {
        return "Hi, I'm {$this->name} and I'm {$this->age} years old.";
    }
}

$john = new Person("John", 30);
echo $john->greet();

/* 10. Superglobals */
echo $_SERVER['HTTP_HOST'];
echo $_GET['name'];
echo $_POST['data'];
echo $_SESSION['user'];
echo $_COOKIE['site'];

/* 11. Sessions */
session_start();
$_SESSION['username'] = 'JohnDoe';
echo $_SESSION['username'];

// Destroy Session
session_destroy();

/* 12. Cookies */
setcookie("user", "John", time() + 3600, "/"); // Expires in 1 hour
if (isset($_COOKIE['user'])) {
    echo $_COOKIE['user'];
}

/* 13. File Handling */
$file = fopen("example.txt", "w");
fwrite($file, "Hello, World!");
fclose($file);

// Read file
$content = file_get_contents("example.txt");
echo $content;

/* 14. Error Handling */
try {
    if (!file_exists("missing.txt")) {
        throw new Exception("File not found.");
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}

/* 15. Database Connection (PDO) */
try {
    $pdo = new PDO("mysql:host=localhost;dbname=testdb", "root", "password");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Insert Data
    $stmt = $pdo->prepare("INSERT INTO users (name, age) VALUES (:name, :age)");
    $stmt->execute(["name" => "John", "age" => 30]);

    // Fetch Data
    $stmt = $pdo->query("SELECT * FROM users");
    while ($row = $stmt->fetch()) {
        print_r($row);
    }
} catch (PDOException $e) {
    echo "Database Error: " . $e->getMessage();
}

/* 16. Full Example: Session, Form, and Storage */
// Start session
session_start();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_SESSION['name'] = $_POST['name'];
    header("Location: welcome.php");
    exit;
}

// HTML Form
?>
<!DOCTYPE html>
<html>
<body>
<form method="POST" action="">
    Name: <input type="text" name="name">
    <input type="submit" value="Submit">
</form>
</body>
</html>
<?php

// welcome.php
session_start();
echo "Welcome, " . htmlspecialchars($_SESSION['name']);

/* 17. Simple Output */
echo "Hello, World!";
?>

