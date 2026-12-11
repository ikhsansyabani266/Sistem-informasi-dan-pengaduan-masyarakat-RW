<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'upload';

try {
    if ($method !== 'POST') {
        jsonError('Metode tidak diizinkan.', 405);
    }

    if ($action === 'delete') {
        requireAdmin();
        $body = readJsonBody();
        $path = (string)($body['path'] ?? '');
        deleteLocalPhoto($path);
        jsonOut(['ok' => true]);
    }

    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        jsonError('File foto tidak ditemukan atau gagal diunggah.', 400);
    }

    $file = $_FILES['file'];
    if (!isset($file['tmp_name'], $file['size']) || !is_uploaded_file($file['tmp_name'])) {
        jsonError('File upload tidak valid.', 400);
    }
    if ((int)$file['size'] <= 0 || (int)$file['size'] > MAX_UPLOAD_BYTES) {
        jsonError('Ukuran foto maksimal 2 MB.', 400);
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    if ($mime !== 'image/webp') {
        jsonError('Format foto wajib WebP.', 400);
    }

    $uploadDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        jsonError('Gagal menyiapkan folder penyimpanan foto.', 500);
    }

    $filename = bin2hex(random_bytes(16)) . '.webp';
    $dest = $uploadDir . DIRECTORY_SEPARATOR . $filename;
    if (!move_uploaded_file($file['tmp_name'], $dest)) {
        jsonError('Gagal menyimpan file foto.', 500);
    }

    jsonOut(['path' => 'uploads/' . $filename]);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Gagal mengunggah foto.', 500);
}
