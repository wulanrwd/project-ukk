<!-- login.php -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Sigma</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #fff5f7 0%, #ffe6ea 100%);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
        }

        .login-container {
            background: #fff;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            width: 350px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .login-container h2 {
            color: #c0392b;
            font-size: 2em;
            margin-bottom: 20px;
        }

        .input-group {
            margin-bottom: 20px;
            text-align: left;
        }

        .input-group label {
            display: block;
            color: #c0392b;
            font-size: 0.9em;
            margin-bottom: 5px;
        }

        .input-group input {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            outline: none;
            font-size: 1em;
        }

        .login-btn {
            background: #c0392b;
            color: #fff;
            border: none;
            padding: 12px;
            width: 100%;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: background 0.3s;
        }

        .login-btn:hover {
            background: #a93226;
        }

        .extra-link {
            margin-top: 15px;
            font-size: 0.85em;
        }

        .extra-link a {
            color: #c0392b;
            text-decoration: none;
            font-weight: bold;
        }

        .extra-link a:hover {
            text-decoration: underline;
        }

        .error-message {
            color: #e74c3c;
            text-align: center;
            margin-bottom: 10px;
            font-size: 0.85em;
        }

        .sigma-logo {
            position: absolute;
            top: 10px;
            left: 10px;
            font-size: 1.2em;
            color: #c0392b;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="sigma-logo">SIGMA</div>
        <h2>Login</h2>
        <?php
        session_start();
        if (isset($_SESSION['error'])) {
            echo '<div class="error-message">' . $_SESSION['error'] . '</div>';
            unset($_SESSION['error']);
        }
        ?>
        <form action="proses_login.php" method="POST">
            <div class="input-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" required>
            </div>
            <div class="input-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
            </div>
            <button type="submit" class="login-btn">Masuk</button>
        </form>
        <div class="extra-link">
            Belum punya akun? <a href="register.php">Daftar</a>
        </div>
    </div>
</body>
</html>