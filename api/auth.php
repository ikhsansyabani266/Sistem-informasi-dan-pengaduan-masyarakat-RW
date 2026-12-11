<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'me';

try {
    if ($method === 'GET' && $action === 'me') {
        jsonOut(['admin' => getCurrentAdmin()]);
    }

    if ($method === 'POST' && $action === 'login') {
        $body = readJsonBody();
        $username = strtolower(trim((string)($body['username'] ?? '')));
        $password = (string)($body['password'] ?? '');

        // Dukung input username atau username@domain
        if (str_contains($username, '@')) {
            $username = explode('@', $username, 2)[0];
        }

        startAdminSession();
        enforceLoginRateLimit();
        if ($username === '' || $password === '') {
            recordLoginFailure();
            jsonError('Username atau password salah.', 401);
        }

        $stmt = getDb()->prepare('SELECT id, username, password_hash, full_name FROM admins WHERE username = ? LIMIT 1');
        $stmt->execute([$username]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($password, $row['password_hash'])) {
            recordLoginFailure();
            jsonError('Username atau password salah.', 401);
        }

        clearLoginFailures();
        session_regenerate_id(true);
        $_SESSION['admin_id'] = (int)$row['id'];

        jsonOut([
            'admin' => [
                'id'        => (int)$row['id'],
                'username'  => $row['username'],
                'full_name' => $row['full_name'],
            ],
        ]);
    }

    if ($method === 'POST' && $action === 'logout') {
        startAdminSession();
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();
        jsonOut(['ok' => true]);
    }

    jsonError('Endpoint tidak ditemukan.', 404);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
