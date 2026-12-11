<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $stmt = $pdo->prepare('
                SELECT id, name, role, phone, whatsapp, sort_order
                FROM emergency_contacts
                WHERE name LIKE ? OR role LIKE ? OR phone LIKE ?
                ORDER BY sort_order ASC, id ASC
            ');
            $stmt->execute([$like, $like, $like]);
        } else {
            $stmt = $pdo->query('
                SELECT id, name, role, phone, whatsapp, sort_order
                FROM emergency_contacts
                ORDER BY sort_order ASC, id ASC
            ');
        }
        $rows = $stmt->fetchAll();
        foreach ($rows as &$r) {
            $r['id'] = (int)$r['id'];
            $r['sort_order'] = (int)$r['sort_order'];
        }
        jsonOut(['data' => $rows]);
    }

    if ($method === 'POST') {
        requireAdmin();
        $body = readJsonBody();

        if ($action === 'delete') {
            $id = (int)($body['id'] ?? 0);
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $stmt = $pdo->prepare('DELETE FROM emergency_contacts WHERE id = ?');
            $stmt->execute([$id]);
            if ($stmt->rowCount() === 0) {
                jsonError('Kontak tidak ditemukan.', 404);
            }
            jsonOut(['ok' => true]);
        }

        if ($action === 'create' || $action === 'update') {
            $name     = trim((string)($body['name'] ?? ''));
            $role     = trim((string)($body['role'] ?? ''));
            $phone    = trim((string)($body['phone'] ?? ''));
            $whatsapp = isset($body['whatsapp']) && trim((string)$body['whatsapp']) !== '' ? trim((string)$body['whatsapp']) : null;

            $digits = preg_replace('/\D/', '', $phone);
            if (mb_strlen($name) < 3 || mb_strlen($name) > 120) {
                jsonError('Nama kontak wajib diisi (min. 3 karakter).', 400);
            }
            if (mb_strlen($role) < 3 || mb_strlen($role) > 160) {
                jsonError('Peran/keterangan wajib diisi.', 400);
            }
            if (mb_strlen($phone) < 6 || mb_strlen($phone) > 60 || strlen($digits) < 3) {
                jsonError('Nomor telepon/WhatsApp tidak valid.', 400);
            }

            if ($action === 'update') {
                $id = (int)($body['id'] ?? 0);
                if ($id <= 0) {
                    jsonError('ID tidak valid.', 400);
                }
                $chk = $pdo->prepare('SELECT id FROM emergency_contacts WHERE id = ? LIMIT 1');
                $chk->execute([$id]);
                if (!$chk->fetch()) {
                    jsonError('Kontak tidak ditemukan.', 404);
                }
                $stmt = $pdo->prepare('
                    UPDATE emergency_contacts SET name = ?, role = ?, phone = ?, whatsapp = ?
                    WHERE id = ?
                ');
                $stmt->execute([$name, $role, $phone, $whatsapp, $id]);
                jsonOut(['data' => ['id' => $id]]);
            }

            $stmt = $pdo->prepare('
                INSERT INTO emergency_contacts (name, role, phone, whatsapp)
                VALUES (?, ?, ?, ?)
            ');
            $stmt->execute([$name, $role, $phone, $whatsapp]);
            jsonOut(['data' => ['id' => (int)$pdo->lastInsertId()]], 201);
        }

        jsonError('Aksi tidak dikenali.', 400);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
