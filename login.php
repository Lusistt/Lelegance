<?php
session_start();
include 'php/config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM users WHERE email='$email'";
$result = mysqli_query($conn, $sql);

$user = mysqli_fetch_assoc($result);

if ($user && password_verify($password, $user['password'])) {

$_SESSION['user_id'] = $user['id'];
$_SESSION['user_name'] = $user['first_name'];

header("Location: dashboard.php");
exit();

} else {
$error = "Invalid email or password";
}
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Login</title>

  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="auth-container">

<form method="POST" class="auth-form">

<h1>Welcome Back</h1>

<input type="email" name="email" placeholder="Email" required>

<input type="password" name="password" placeholder="Password" required>

<button type="submit">Login</button>

<a href="signup.php">Create account</a>

</form>

</div>

</body>
</html>