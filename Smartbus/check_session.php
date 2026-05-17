<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Allow frontend access
header('Access-Control-Allow-Credentials: true');

// NO REDIRECTS - Always return JSON
session_start();

if (isset($_SESSION['user_email'])) {
    echo json_encode([
        'logged_in' => true,
        'user_email' => $_SESSION['user_email']
    ]);
} else {
    // Guest user - NO REDIRECT
    echo json_encode([
        'logged_in' => false,
        'user_email' => null
    ]);
}
exit; // Stop execution
?>