<?php
    include_once(__DIR__. '/data.php');




    $numberLegendary = count(array_filter($potions, fn($postion) => $postion["rarity"] === "legendary"));

    $values = array_map(fn($pos) => $pos["value"] , $potions);

    $totalVal = $sum = array_reduce($values, fn($acc, $num) => $acc + $num, 0);

    //////////////////////////
    $allwithoutLeg = array_filter($potions, fn($postion) => $postion["rarity"] != "legendary");
    $allValues = array_map(fn($pos) => $pos["value"] , $allwithoutLeg);
    $max = max($allValues);



?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Task 4</title>
    <link rel="stylesheet" href="index.css" />
</head>

<body>
    <h1>4. Potions</h1>
    <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Color</th>
                <th>Price</th>
            </tr>
        </thead>
        <tbody>
        <?php foreach ($potions as $potion) : ?>
            <tr class="<?= ($potion["value"] === $max )? "highlighted": ""; ?>">
                <td
            style="color:
            <?php if($potion["rarity"] === "epic") : ?>purple
            <?php elseif ($potion["rarity"] === "rare"): ?>blue
            <?php elseif ($potion["rarity"] === "legendary") : ?>orange
            <?php else :?>green
             <?php endif?>
             ;"
              ><?=$potion["name"]?></td><td style="background-color: <?=$potion["color"]?>;"></td><td><?=$potion["value"]?></td></tr>
        <?php endforeach ?>
        </tbody>
    </table>

    <b>Number of legendary potions: <?=$numberLegendary?><br>
    <b>Total value of all potions: <?=$totalVal?> gold
</body>
</html>


