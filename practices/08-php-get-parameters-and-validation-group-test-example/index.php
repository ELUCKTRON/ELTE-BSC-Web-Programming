<?php

// Access Restriction Based on IP
$allowedIpPrefix = "157.181";
$visitorIp = $_SERVER['REMOTE_ADDR'];
if (strpos($visitorIp, $allowedIpPrefix) !== 0) {
    echo "No access";
  //  exit;
}

// Greeting Using URL Parameter
$name = isset($_GET['name']) ? htmlspecialchars($_GET['name']) : 'Guest';
echo "Hello, " . $name;

// Background Color Based on Parameter
$backgroundColor = isset($_GET['color']) ? htmlspecialchars($_GET['color']) : 'white';
?>






<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Concepts Practice</title>
    <style>
        body {
            background-color: <?= $backgroundColor ?>;
        }
    </style>
</head>
<body>

<!-- Linear Equation Solver with Error Handling -->
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $a = isset($_POST['a']) ? (float)$_POST['a'] : 0;
    $b = isset($_POST['b']) ? (float)$_POST['b'] : 0;
    $errors = [];

    if ($a == 0) {
        $errors[] = "Value of 'a' cannot be zero.";
    }

    if (empty($errors)) {
        $solution = -$b / $a;
    }
}
?>


<ul>
    <?php foreach ($errors ?? [] as $error) : ?>
        <li><?= htmlspecialchars($error) ?></li>
    <?php endforeach ?>
</ul>


<form method="post">
    <label for="a">Value of a:</label>
    <input type="text" name="a" value="<?= htmlspecialchars($_POST['a'] ?? '') ?>">
    <label for="b">Value of b:</label>
    <input type="text" name="b" value="<?= htmlspecialchars($_POST['b'] ?? '') ?>">
    <button type="submit">Solve</button>
</form>
<?php if (isset($solution)) : ?>
    <p>Solution: x = <?= $solution ?></p>
<?php endif; ?>

<!-- Employee Records Filtering and Highlighting -->
<?php
$employees = [
    ['name' => 'Alice', 'position' => 'Manager', 'salary' => 5000],
    ['name' => 'Bob', 'position' => 'Developer', 'salary' => 4000],
    ['name' => 'Charlie', 'position' => 'Designer', 'salary' => 3500],
    ['name' => 'Diana', 'position' => 'Developer', 'salary' => 4500],
];

$highestSalary = max(array_column($employees, 'salary'));
$filterName = $_GET['filter_name'] ?? '';
$filterPosition = $_GET['filter_position'] ?? '';
$filteredEmployees = array_filter($employees, function ($employee) use ($filterName, $filterPosition) {
    $nameMatches = empty($filterName) || stripos($employee['name'], $filterName) !== false;
    $positionMatches = empty($filterPosition) || $employee['position'] === $filterPosition;
    return $nameMatches && $positionMatches;
});
?>

<form method="get">
    <label for="filter_name">Filter by Name:</label>
    <input type="text" name="filter_name" value="<?= htmlspecialchars($filterName) ?>">
    <label for="filter_position">Filter by Position:</label>
    <select name="filter_position">
        <option value="">All Positions</option>
        <?php
        $positions = array_unique(array_column($employees, 'position'));
        foreach ($positions as $position) :
        ?>
            <option value="<?= $position ?>" <?= $filterPosition === $position ? 'selected' : '' ?>><?= $position ?></option>
        <?php endforeach; ?>
    </select>
    <button type="submit">Filter</button>
</form>

<table >
    <tr>
        <th>Name</th>
        <th>Position</th>
        <th>Salary</th>
    </tr>
    <?php foreach ($filteredEmployees as $employee) : ?>
        <tr style="background-color: <?= $employee['salary'] == $highestSalary ? 'orange' : 'transparent' ?>;">
            <td><a href="?employee=<?= urlencode($employee['name']) ?>"><?= htmlspecialchars($employee['name']) ?></a></td>
            <td><?= htmlspecialchars($employee['position']) ?></td>
            <td><?= htmlspecialchars($employee['salary']) ?></td>
        </tr>
    <?php endforeach; ?>
</table>

<!-- Display Employee Details -->
<?php
if (isset($_GET['employee'])) {
    $employeeName = $_GET['employee'];
    $employeeDetails = array_filter($employees, function ($employee) use ($employeeName) {
        return $employee['name'] === $employeeName;
    });
    if (!empty($employeeDetails)) {
        $employee = current($employeeDetails);
        echo "<h2>Details of " . htmlspecialchars($employee['name']) . ":</h2>";
        echo "<p>Position: " . htmlspecialchars($employee['position']) . "</p>";
        echo "<p>Salary: " . htmlspecialchars($employee['salary']) . "</p>";
    }
}

?>

</body>
</html>
