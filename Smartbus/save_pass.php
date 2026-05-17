<?php

header("Content-Type: application/json");

// DATABASE CONNECTION
$conn = new mysqli("localhost", "root", "", "buswebsite", 3307);

// CHECK CONNECTION
if ($conn->connect_error) {

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit;
}

// GET DATA
$user_email = $_POST['user_email'] ?? '';
$pass_type = $_POST['pass_type'] ?? '';
$price = $_POST['price'] ?? '';

// VALIDATION
if (empty($user_email) || empty($pass_type) || empty($price)) {

    echo json_encode([
        "success" => false,
        "message" => "Missing required fields"
    ]);

    exit;
}

// INSERT QUERY
$sql = "INSERT INTO passes(user_email, pass_type, price)
VALUES('$user_email', '$pass_type', '$price')";

// EXECUTE QUERY
if (mysqli_query($conn, $sql)) {

    echo json_encode([
        "success" => true
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Database insert failed"
    ]);
}

mysqli_close($conn);

?>