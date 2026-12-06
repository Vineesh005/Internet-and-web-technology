
<?php

session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $_SESSION["username"] = $_POST["username"];

    echo "<h2>Welcome " . htmlspecialchars($_SESSION["username"]) . "</h2>";

    echo "Session Created Successfully!";

}

?>
