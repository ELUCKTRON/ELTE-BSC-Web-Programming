<?php
$forecast = [
    [
        "date"  => "2024-11-23",
        "icon"  => "10d",
        "daily_min" => "2",
        "daily_max" => "10",
    ],
    [
        "date"  => "2024-11-24",
        "icon"  => "50d",
        "daily_min" => "2",
        "daily_max" => "10",
    ],
    [
        "date"  => "2024-11-25",
        "icon"  => "02d",
        "daily_min" => "2",
        "daily_max" => "10",
    ],
    [
        "date"  => "2024-11-26",
        "icon"  => "04d",
        "daily_min" => "-1",
        "daily_max" => "10",
    ],
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Weather forecast</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/elte-fi/www-assets@19.10.16/styles/mdss.min.css">
    <style>
        table { border-collapse: collapse; }
        tr:nth-child(even) { background-color: #eee; }
        .freezing { border-left: 5px solid lightblue; }
    </style>
</head>
<body>
    <h1>Weather forecast</h1>
    <table>
        <tr>
            <th>Day</th>
            <th>Weather</th>
            <th>Temperature</th>
        </tr>
        <?php foreach ($forecast as $cast) :?>
        <tr <?=( (int)$cast["daily_min"] < 0 )? 'class="freezing"' : "" ; ?> >
            <td><?=date("D, M j",strtotime($cast["date"]))?></td>
            <td><img src="https://openweathermap.org/img/wn/<?=$cast["icon"]?>.png"></td>
            <td><?=$cast["daily_max"]?> / <?=$cast["daily_min"]?> C</td>
        </tr>
        <?php endforeach?>
        <!-- <tr class="freezing">
            <td>Mon, Nov 22.</td>
            <td><img src="https://openweathermap.org/img/wn/03d.png"></td>
            <td>12 / 2 C</td>
        </tr> -->
    </table>
</body>
</html>
