<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

try {
    $rows = getDb()->query('SELECT id, name FROM areas ORDER BY id ASC')->fetchAll();
    foreach ($rows as &$r) {
        $r['id'] = (int)$r['id'];
    }
    jsonOut(['data' => $rows]);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Gagal memuat daftar RT.', 500);
}
