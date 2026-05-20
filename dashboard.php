<?php
session_start();
include 'php/config.php';

// αν δεν είναι logged in → γύρνα login
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}

$user_id = $_SESSION['user_id'];
$user_name = $_SESSION['user_name'];

// παίρνουμε τις κρατήσεις του χρήστη
$sql = "SELECT * FROM reservations WHERE user_id = ? ORDER BY reservation_date DESC";
$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Dashboard</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="dashboard">

  <h1>Welcome, <?php echo $user_name; ?> 👋</h1>

  <a href="logout.php" class="logout-btn">Logout</a>

  <h2>Your Reservations</h2>

  <table border="1" cellpadding="10">
    <tr>
      <th>Date</th>
      <th>Time</th>
      <th>Guests</th>
      <th>Created At</th>
    </tr>

    <?php while ($row = mysqli_fetch_assoc($result)) { ?>
      <tr>
        <td><?php echo $row['reservation_date']; ?></td>
        <td><?php echo $row['reservation_time']; ?></td>
        <td><?php echo $row['guests']; ?></td>
        <td><?php echo $row['created_at']; ?></td>
      </tr>
    <?php } ?>

  </table>

</div>

</body>
</html>