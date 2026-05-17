<?php
require_once 'config.php';

if ($_POST) {
    $email = trim($_POST['email']);
    $phone = trim($_POST['phone']);
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];
    $captcha = strtoupper(trim($_POST['captcha']));
    
    // Server-side captcha (simple math for demo)
    $server_captcha = $_SESSION['captcha'] ?? '1234';
    
    // Validation
    $errors = [];
    
    if ($captcha !== $server_captcha) {
        $errors[] = 'Invalid captcha!';
    }
    
    if ($password !== $confirm_password) {
        $errors[] = 'Passwords do not match!';
    }
    
    if (strlen($password) < 8) {
        $errors[] = 'Password must be at least 8 characters!';
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Invalid email format!';
    }
    
    if (!preg_match('/^[0-9]{10,12}$/', $phone)) {
        $errors[] = 'Invalid phone number!';
    }
    
    if (empty($errors)) {
        // Check if user exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? OR phone = ?");
        $stmt->execute([$email, $phone]);
        
        if ($stmt->rowCount() > 0) {
            $errors[] = 'Email or phone already registered!';
        }
    }
    
    if (empty($errors)) {
        // Create user
        $hashed_password = hashPassword($password);
        $stmt = $pdo->prepare("INSERT INTO users (email, phone, password) VALUES (?, ?, ?)");
        
        if ($stmt->execute([$email, $phone, $hashed_password])) {
            $_SESSION['user_id'] = $pdo->lastInsertId();
            $_SESSION['user_email'] = $email;
            $_SESSION['logged_in'] = true;
            
            echo json_encode(['success' => true, 'message' => 'Account created successfully! Welcome!']);
        } else {
            $errors[] = 'Registration failed. Try again.';
        }
    }
    
    if (!empty($errors)) {
        echo json_encode(['success' => false, 'message' => implode('<br>', $errors)]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request!']);
}
?>