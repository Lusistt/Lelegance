<?php
include 'php/config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

$first = $_POST['first_name'];
$last = $_POST['last_name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

$sql = "INSERT INTO users(first_name,last_name,phone,email,password)
VALUES('$first','$last','$phone','$email','$password')";

mysqli_query($conn, $sql);

header("Location: login.php");
}
?>

<!DOCTYPE html>
<html>
<head>
  <title>Signup</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="auth-container">

<form method="POST" class="auth-form">

<h1>Create Account</h1>

<input type="text" name="first_name" placeholder="First Name" required>

<input type="text" name="last_name" placeholder="Last Name" required>

<input type="text" name="phone" placeholder="Phone" required>

<input type="email" name="email" placeholder="Email" required>

<input type="password" name="password" placeholder="Password" required>

<button type="submit">Create Account</button>

</form>

</div>

</body>
</html>