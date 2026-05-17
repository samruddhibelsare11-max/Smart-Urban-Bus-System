<?php
$host = 'localhost';
$dbname = 'bus_website';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    echo "✅ Connected to bus_website<br>";
    
    // Check table
    $stmt = $pdo->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount()) {
        echo "✅ users table exists<br>";
        
        // Show users count
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
        echo "📊 Users: " . $stmt->fetch()['count'] . "<br>";
    } else {
        echo "❌ users table missing. Run the CREATE TABLE SQL above.";
    }
    
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage();
}
?>