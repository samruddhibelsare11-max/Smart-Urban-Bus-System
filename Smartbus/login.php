<?php

header('Content-Type: application/json');

$conn = new mysqli("localhost", "root", "", "buswebsite",3307);

if ($conn->connect_error) {

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit();
}

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

if (empty($email) || empty($password)) {

    echo json_encode([
        "success" => false,
        "message" => "Email and password required"
    ]);

    exit();
}

$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");

$stmt->bind_param("s", $email);

$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {

    $user = $result->fetch_assoc();

    if (password_verify($password, $user['password'])) {

        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => [
                "email" => $user['email']
            ]
        ]);

    } else {

        echo json_encode([
            "success" => false,
            "error" => "wrong_password"
        ]);
    }

} else {

    echo json_encode([
        "success" => false,
        "error" => "no_account"
    ]);
}

$conn->close();

?>