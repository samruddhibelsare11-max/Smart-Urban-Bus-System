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

// GET FORM DATA
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$password = $_POST['password'] ?? '';

// CHECK EMPTY FIELDS
if (empty($email) || empty($phone) || empty($password)) {

    echo json_encode([
        "success" => false,
        "message" => "All fields required"
    ]);

    exit;
}

// CHECK EXISTING USER
$sql = "SELECT * FROM users WHERE email='$email' OR phone='$phone'";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {

    echo json_encode([
        "error" => "user_exists"
    ]);

    exit;
}

// HASH PASSWORD
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// INSERT USER
$insert = "INSERT INTO users(email, phone, password)
VALUES('$email', '$phone', '$hashedPassword')";

if (mysqli_query($conn, $insert)) {

    echo json_encode([
        "success" => true
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Registration failed"
    ]);
}

mysqli_close($conn);

?>