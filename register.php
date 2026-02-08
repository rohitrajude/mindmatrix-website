<!-- In your HTML form -->
<form action="process.php" method="POST">

<!-- In process.php -->
<?php
// Process form data
header('Location: success.html'); // Redirect after submission
exit;
?>