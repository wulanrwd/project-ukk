<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Login - SIGMA</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css" rel="stylesheet">
<style>
    body {
        margin: 0;
        font-family: 'Poppins', sans-serif;
        background: linear-gradient(135deg, #f4f4f4 50%, #c44536 50%);
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .login-card {
        background: rgba(255,255,255,0.15);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 40px;
        width: 350px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        color: white;
        animation: fadeIn 0.6s ease-in-out;
    }
    .login-card h2 {
        text-align: center;
        margin-bottom: 20px;
        font-weight: 600;
    }
    .input-group {
        margin-bottom: 15px;
    }
    .input-group input, .input-group select {
        width: 100%;
        padding: 10px 40px 10px 15px;
        border-radius: 8px;
        border: none;
        outline: none;
        font-size: 14px;
    }
    .input-group i {
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: #c44536;
    }
    .btn-sigma {
        width: 100%;
        padding: 10px;
        border-radius: 8px;
        background: #c44536;
        border: none;
        color: white;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .btn-sigma:hover {
        background: #a53429;
        transform: translateY(-2px);
    }
    .link {
        margin-top: 10px;
        font-size: 14px;
        text-align: center;
    }
    .link a {
        color: white;
        font-weight: 500;
        text-decoration: none;
    }
    .link a:hover {
        text-decoration: underline;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px);}
        to { opacity: 1; transform: translateY(0);}
    }
</style>
</head>
<body>

<div class="login-card">
    <h2>Login</h2>
    <form action="proses_login.php" method="POST">
        <div class="input-group" style="position: relative;">
            <select name="role" required>
                <option value="">Pilih Role</option>
                <option value="Tatib">Admin Tatib</option>
                <option value="Sarpras">Admin Sarpras</option>
                <option value="OSIS">Admin OSIS</option>
                <option value="Guru">Guru</option>
                <option value="Siswa">Siswa</option>
            </select>
            <i class="bi bi-people"></i>
        </div>
        <div class="input-group" style="position: relative;">
            <input type="text" name="username" placeholder="Username" required>
            <i class="bi bi-person"></i>
        </div>
        <div class="input-group" style="position: relative;">
            <input type="password" name="password" placeholder="Password" required>
            <i class="bi bi-lock"></i>
        </div>
        <button type="submit" class="btn-sigma">Masuk</button>
    </form>
    <div class="link">
        Belum punya akun? <a href="register.php">Daftar</a>
    </div>
</div>

</body>
</html>
