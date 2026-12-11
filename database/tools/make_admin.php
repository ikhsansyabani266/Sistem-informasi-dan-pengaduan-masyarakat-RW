<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit("Akses ditolak: skrip ini hanya dapat dijalankan lewat CLI.\n");
}

require_once dirname(__DIR__, 2) . '/api/config.php';

function promptLine(string $label): string {
    echo $label;
    $line = fgets(STDIN);
    return $line === false ? '' : trim($line);
}

function promptHidden(string $label): string {
    echo $label;
    if (stripos(PHP_OS_FAMILY, 'Windows') !== false) {
        $cmd = 'powershell -NoProfile -Command "$s = Read-Host -AsSecureString; [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))"';
        $val = shell_exec($cmd);
        echo PHP_EOL;
        return $val === null ? '' : rtrim($val, "\r\n");
    }
    if (function_exists('shell_exec') && trim((string)shell_exec('command -v stty')) !== '') {
        shell_exec('stty -echo');
        $line = fgets(STDIN);
        shell_exec('stty echo');
        echo PHP_EOL;
        return $line === false ? '' : rtrim($line, "\r\n");
    }
    $line = fgets(STDIN);
    return $line === false ? '' : rtrim($line, "\r\n");
}

echo "=== Buat / Perbarui Akun Pengurus RW (RW Peduli) ===\n";

$username = strtolower(promptLine('Username (3-50 karakter, huruf/angka/._-): '));
if (!preg_match('/^[a-z0-9._-]{3,50}$/', $username)) {
    fwrite(STDERR, "Error: Username tidak valid.\n");
    exit(1);
}

$fullName = promptLine('Nama lengkap (3-100 karakter): ');
if (mb_strlen($fullName) < 3 || mb_strlen($fullName) > 100) {
    fwrite(STDERR, "Error: Nama lengkap wajib 3-100 karakter.\n");
    exit(1);
}

$password = promptHidden('Password (min. 6 karakter): ');
if (mb_strlen($password) < 6) {
    fwrite(STDERR, "Error: Password minimal 6 karakter.\n");
    exit(1);
}

$confirm = promptHidden('Ulangi password: ');
if ($password !== $confirm) {
    fwrite(STDERR, "Error: Konfirmasi password tidak cocok.\n");
    exit(1);
}

try {
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $pdo = getDb();
    $stmt = $pdo->prepare('
        INSERT INTO admins (username, password_hash, full_name)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE
            password_hash = VALUES(password_hash),
            full_name = VALUES(full_name)
    ');
    $stmt->execute([$username, $hash, $fullName]);
    echo "Sukses: Akun pengurus '$username' ($fullName) berhasil disimpan.\n";
} catch (Throwable $e) {
    fwrite(STDERR, "Gagal menyimpan akun pengurus: " . $e->getMessage() . "\n");
    exit(1);
}
