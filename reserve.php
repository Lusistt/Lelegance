<?php
session_start();
include 'php/config.php';

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: reservation.html");
    exit();
}

$user_id = $_SESSION['user_id'];

$date = $_POST['date'] ?? '';
$time = $_POST['time'] ?? '';
$guests = $_POST['guests'] ?? '';
?>

<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Reservation Success</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="success-popup">

<h1>Reservation Confirmed 🍽️</h1>

<p>Thank you for your reservation.</p>

<p>We have received your request successfully.</p>

<p>📩 A confirmation email has been sent (demo).</p>

<a href="index.html">Return Home</a>

</div>

</body>
</html>