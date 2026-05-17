<!DOCTYPE html>
<html>
<body>
    <h2>🧪 TEST 1: Basic Form</h2>
    <form method="POST" action="test1.php">
        <input name="email" placeholder="email" required><br><br>
        <input name="phone" placeholder="phone" required><br><br>
        <button type="submit">TEST SAVE</button>
    </form>
    
    <?php
    if ($_POST) {
        echo "<h3>✅ FORM WORKS! Data received:</h3>";
        echo "Email: " . $_POST['email'] . "<br>";
        echo "Phone: " . $_POST['phone'] . "<br>";
    }
    ?>
</body>
</html>