<?php
include "db.php";

$title = $_POST['title'];
$year = $_POST['year'];
$poster = $_POST['poster'];

$sql = $conn->prepare("INSERT INTO movies (title, year, poster) VALUES (?, ?, ?)");
$sql->bind_param("sss", $title, $year, $poster);
$sql->execute();

$sql->close();
$conn->close();
?>
