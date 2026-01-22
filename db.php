<?php
$conn = new mysqli("localhost", "root", "aayushshah", "movie_db");
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
