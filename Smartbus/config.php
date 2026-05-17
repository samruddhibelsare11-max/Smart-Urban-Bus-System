<?php
session_start();

$host = 'localhost';
$dbname = 'bus_website';
$username = 'root';  // Change to your DB user
$password = '';      // Change to your DB password

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// ================= YOUR EXISTING FUNCTIONS (KEEP UNCHANGED) =================
// Function to hash password
function hashPassword($password) {
    return password_hash($password, PASSWORD_DEFAULT);
}

// Function to verify password
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

// ================= NEW PASS FUNCTIONS (ADDED) =================
// Get current logged-in user
function getCurrentUser($pdo) {
    if (isset($_SESSION['user_id'])) {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$_SESSION['user_id']]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    return null;
}

// Get user's passes history
function getUserPasses($pdo, $userId, $limit = 10) {
    $stmt = $pdo->prepare("
        SELECT * FROM passes 
        WHERE user_id = ? 
        ORDER BY booked_at DESC 
        LIMIT ?
    ");
    $stmt->execute([$userId, $limit]);
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

// Check if pass is valid
function isPassValid($pdo, $passId) {
    $stmt = $pdo->prepare("
        SELECT * FROM passes 
        WHERE pass_id = ? AND status = 'active' AND expires_at > NOW()
    ");
    $stmt->execute([$passId]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}

// ================= PASSES TABLE AUTO-CREATE (RUN ONCE) =================
function createPassesTable($pdo) {
    $pdo->exec("CREATE TABLE IF NOT EXISTS passes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        pass_type ENUM('daily_pass', 'monthly_pass', 'daily_ticket') NOT NULL,
        pass_subtype ENUM('pune', 'full', 'single') DEFAULT 'pune',
        bus_number VARCHAR(10),
        source_stop VARCHAR(100),
        dest_stop VARCHAR(100),
        gender ENUM('male', 'female', 'other'),
        gov_id_type VARCHAR(20),
        gov_id_last4 VARCHAR(10),
        price INT NOT NULL,
        route_info TEXT,
        region_name VARCHAR(50),
        pass_id VARCHAR(20) UNIQUE NOT NULL,
        validity_days INT DEFAULT 1,
        booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        expires_at TIMESTAMP,
        status ENUM('active', 'expired', 'used') DEFAULT 'active',
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_user_type (user_id, pass_type),
        INDEX idx_expiry (expires_at)
    )");
}

// Auto-create table (runs once, safe to keep)
createPassesTable($pdo);

// Current user for all pages
$currentUser = getCurrentUser($pdo);
?>