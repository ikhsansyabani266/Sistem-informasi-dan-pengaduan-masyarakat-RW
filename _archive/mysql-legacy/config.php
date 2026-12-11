<?php
declare(strict_types=1);

const TEMPLATE_MENUNGGU = 'Laporan diterima. Pengurus RW akan meninjau lokasi.';
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB
const REQUIRED_PHP_EXTENSIONS = ['mbstring', 'fileinfo', 'pdo_mysql'];

$missingExtensions = array_values(array_filter(
    REQUIRED_PHP_EXTENSIONS,
    static fn(string $ext): bool => !extension_loaded($ext),
));
if ($missingExtensions !== []) {
    error_log('Ekstensi PHP wajib belum aktif: ' . implode(', ', $missingExtensions));
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, 'Ekstensi PHP wajib belum aktif: ' . implode(', ', $missingExtensions) . PHP_EOL);
        exit(1);
    }
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['error' => 'Server belum dikonfigurasi dengan benar.'], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Muat variabel lingkungan dari file .env di root proyek (jika tersedia).
 * Tidak menimpa environment variable yang sudah diset oleh server.
 */
function loadEnv(string $envPath): void {
    static $loaded = false;
    if ($loaded || !is_file($envPath)) {
        return;
    }
    $loaded = true;
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
            continue;
        }
        [$name, $value] = explode('=', $trimmed, 2);
        $name = trim($name);
        $value = trim($value);
        if (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        ) {
            $value = substr($value, 1, -1);
        }
        if ($name !== '' && getenv($name) === false) {
            putenv("$name=$value");
            $_ENV[$name] = $value;
        }
    }
}

loadEnv(dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env');

function envVal(string $key, ?string $default = null): ?string {
    $val = $_ENV[$key] ?? getenv($key);
    return ($val !== false && $val !== null) ? (string)$val : $default;
}

date_default_timezone_set(envVal('APP_TIMEZONE', 'Asia/Jakarta'));

function getDb(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $host = envVal('DB_HOST');
    $port = envVal('DB_PORT', '3306');
    $name = envVal('DB_NAME');
    $user = envVal('DB_USER');
    $pass = envVal('DB_PASS', '');

    if (!$host || !$name || !$user) {
        throw new RuntimeException('Konfigurasi database (.env) belum lengkap.');
    }

    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $host, $port, $name);
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
    $pdo->exec("SET time_zone = '+07:00'");
    return $pdo;
}

function startAdminSession(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_name('rwpeduli_sess');
        $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
            || ((int)($_SERVER['SERVER_PORT'] ?? 0) === 443);
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => '/',
            'secure'   => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function requestClientKey(): string {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    return hash('sha256', 'rwpeduli|' . $ip);
}

function enforceLoginRateLimit(): void {
    $now = time();
    $window = 600;
    $maxAttempts = 5;
    $key = requestClientKey();
    $attempts = $_SESSION['login_attempts'][$key] ?? [];
    $attempts = array_values(array_filter($attempts, static fn($time): bool => is_int($time) && ($now - $time) < $window));
    if (count($attempts) >= $maxAttempts) {
        jsonError('Terlalu banyak percobaan login. Coba lagi dalam 10 menit.', 429);
    }
    $_SESSION['login_attempts'][$key] = $attempts;
}

function recordLoginFailure(): void {
    $key = requestClientKey();
    $_SESSION['login_attempts'][$key] = array_merge($_SESSION['login_attempts'][$key] ?? [], [time()]);
} 

function clearLoginFailures(): void {
    $key = requestClientKey();
    unset($_SESSION['login_attempts'][$key]);
} 

function getCurrentAdmin(): ?array {
    startAdminSession();
    $adminId = $_SESSION['admin_id'] ?? null;
    if (!$adminId) {
        return null;
    }
    $stmt = getDb()->prepare('SELECT id, username, full_name FROM admins WHERE id = ? LIMIT 1');
    $stmt->execute([(int)$adminId]);
    $admin = $stmt->fetch();
    if (!$admin) {
        unset($_SESSION['admin_id']);
        return null;
    }
    $admin['id'] = (int)$admin['id'];
    return $admin;
}

function requireAdmin(): array {
    $admin = getCurrentAdmin();
    if (!$admin) {
        jsonError('Akses ditolak. Silakan login terlebih dahulu.', 401);
    }
    return $admin;
}

function jsonOut(array $data, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function jsonError(string $message, int $status = 400): never {
    jsonOut(['error' => $message], $status);
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function isValidDateISO(?string $date): bool {
    if (!$date || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
        return false;
    }
    [$y, $m, $d] = array_map('intval', explode('-', $date));
    return checkdate($m, $d, $y);
}

function todayWib(): string {
    return date('Y-m-d');
}

function isValidPhotoPath(?string $path): bool {
    if ($path === null || $path === '') {
        return true;
    }
    if (!preg_match('#^uploads/[a-zA-Z0-9_-]+\.webp$#', $path)) {
        return false;
    }
    $full = dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path);
    if (!is_file($full) || filesize($full) <= 0 || filesize($full) > MAX_UPLOAD_BYTES) {
        return false;
    }
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($full);
    return $mime === 'image/webp';
}

function deleteLocalPhoto(?string $path): void {
    if (!$path || !preg_match('#^uploads/[a-zA-Z0-9_-]+\.webp$#', $path)) {
        return;
    }
    $full = dirname(__DIR__) . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path);
    if (is_file($full)) {
        @unlink($full);
    }
}
