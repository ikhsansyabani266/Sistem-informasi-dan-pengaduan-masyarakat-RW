<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const ANN_CATEGORIES = ['kerja_bakti', 'keamanan', 'sosial', 'umum'];

function formatAnnRow(array $a): array {
    $a['id'] = (int)$a['id'];
    $a['is_pinned'] = (bool)$a['is_pinned'];
    if (!empty($a['created_at']) && !str_contains($a['created_at'], 'T')) {
        $a['created_at'] = str_replace(' ', 'T', $a['created_at']) . '+07:00';
    }
    return $a;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        if ($action === 'active_count') {
            $count = (int)$pdo->query('
                SELECT COUNT(*) FROM announcements
                WHERE expires_at IS NULL OR expires_at >= CURDATE()
            ')->fetchColumn();
            jsonOut(['count' => $count]);
        }

        if ($action === 'detail') {
            $id = trim((string)($_GET['id'] ?? ''));
            if (!ctype_digit($id)) {
                jsonOut(['data' => null]);
            }
            $includeExpired = ($_GET['include_expired'] ?? '') === '1';
            if ($includeExpired) {
                requireAdmin();
                $stmt = $pdo->prepare('
                    SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
                    FROM announcements WHERE id = ? LIMIT 1
                ');
            } else {
                $stmt = $pdo->prepare('
                    SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
                    FROM announcements
                    WHERE id = ? AND (expires_at IS NULL OR expires_at >= CURDATE())
                    LIMIT 1
                ');
            }
            $stmt->execute([(int)$id]);
            $row = $stmt->fetch();
            jsonOut(['data' => $row ? formatAnnRow($row) : null]);
        }

        // List
        $includeExpired = ($_GET['include_expired'] ?? '') === '1';
        if ($includeExpired) {
            requireAdmin();
        }

        $where = [];
        $params = [];

        if (!$includeExpired) {
            $where[] = '(expires_at IS NULL OR expires_at >= CURDATE())';
        }
        if (($_GET['is_pinned'] ?? '') === '1') {
            $where[] = 'is_pinned = 1';
        }
        $kategori = trim((string)($_GET['kategori'] ?? ''));
        if ($kategori !== '' && in_array($kategori, ANN_CATEGORIES, true)) {
            $where[] = 'category = ?';
            $params[] = $kategori;
        }
        $tanggal = trim((string)($_GET['tanggal'] ?? ''));
        if ($tanggal !== '' && isValidDateISO($tanggal)) {
            $where[] = 'event_date = ?';
            $params[] = $tanggal;
        }
        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $where[] = '(title LIKE ? OR body LIKE ?)';
            array_push($params, $like, $like);
        }

        $whereSql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

        $countStmt = $pdo->prepare("SELECT COUNT(*) FROM announcements $whereSql");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $limit = max(1, min(100, (int)($_GET['limit'] ?? 10)));
        $page = max(1, (int)($_GET['page'] ?? 1));
        $offset = ($page - 1) * $limit;

        $stmt = $pdo->prepare("
            SELECT id, title, category, body, event_date, expires_at, is_pinned, photo_path, created_at
            FROM announcements
            $whereSql
            ORDER BY is_pinned DESC, created_at DESC, id DESC
            LIMIT $limit OFFSET $offset
        ");
        $stmt->execute($params);
        $rows = array_map('formatAnnRow', $stmt->fetchAll());

        jsonOut(['data' => $rows, 'count' => $total]);
    }

    if ($method === 'POST') {
        $admin = requireAdmin();
        $body = readJsonBody();

        if ($action === 'toggle_pin') {
            $id = (int)($body['id'] ?? 0);
            $isPinned = !empty($body['is_pinned']) ? 1 : 0;
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $chk = $pdo->prepare('SELECT id FROM announcements WHERE id = ? LIMIT 1');
            $chk->execute([$id]);
            if (!$chk->fetch()) {
                jsonError('Pengumuman tidak ditemukan.', 404);
            }
            $stmt = $pdo->prepare('UPDATE announcements SET is_pinned = ? WHERE id = ?');
            $stmt->execute([$isPinned, $id]);
            jsonOut(['ok' => true]);
        }

        if ($action === 'delete') {
            $id = (int)($body['id'] ?? 0);
            if ($id <= 0) {
                jsonError('ID tidak valid.', 400);
            }
            $sel = $pdo->prepare('SELECT photo_path FROM announcements WHERE id = ? LIMIT 1');
            $sel->execute([$id]);
            $row = $sel->fetch();
            if (!$row) {
                jsonError('Pengumuman tidak ditemukan.', 404);
            }
            $del = $pdo->prepare('DELETE FROM announcements WHERE id = ?');
            $del->execute([$id]);
            if (!empty($row['photo_path'])) {
                deleteLocalPhoto($row['photo_path']);
            }
            jsonOut(['ok' => true]);
        }

        if ($action === 'create' || $action === 'update') {
            $title     = trim((string)($body['title'] ?? ''));
            $category  = trim((string)($body['category'] ?? ''));
            $eventDate = trim((string)($body['event_date'] ?? ''));
            $expiresAt = isset($body['expires_at']) && trim((string)$body['expires_at']) !== '' ? trim((string)$body['expires_at']) : null;
            $textBody  = trim((string)($body['body'] ?? ''));
            $isPinned  = !empty($body['is_pinned']) ? 1 : 0;
            $photoPath = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

            if (mb_strlen($title) < 5 || mb_strlen($title) > 150) {
                jsonError('Judul wajib diisi (5–150 karakter).', 400);
            }
            if (!in_array($category, ANN_CATEGORIES, true)) {
                jsonError('Kategori wajib dipilih.', 400);
            }
            if (!isValidDateISO($eventDate)) {
                jsonError('Tanggal pelaksanaan wajib diisi.', 400);
            }
            if ($expiresAt !== null && (!isValidDateISO($expiresAt) || $expiresAt < $eventDate)) {
                jsonError('Masa berlaku tidak boleh sebelum tanggal pelaksanaan.', 400);
            }
            if (mb_strlen($textBody) < 10 || mb_strlen($textBody) > 5000) {
                jsonError('Isi pengumuman wajib diisi (10–5000 karakter).', 400);
            }
            if (!isValidPhotoPath($photoPath)) {
                jsonError('Path foto tidak valid.', 400);
            }

            if ($action === 'update') {
                $id = (int)($body['id'] ?? 0);
                if ($id <= 0) {
                    jsonError('ID tidak valid.', 400);
                }
                $oldStmt = $pdo->prepare('SELECT photo_path FROM announcements WHERE id = ? LIMIT 1');
                $oldStmt->execute([$id]);
                $old = $oldStmt->fetch();
                if (!$old) {
                    jsonError('Pengumuman tidak ditemukan.', 404);
                }

                $upd = $pdo->prepare('
                    UPDATE announcements
                    SET title = ?, category = ?, event_date = ?, expires_at = ?, body = ?, is_pinned = ?, photo_path = ?
                    WHERE id = ?
                ');
                $upd->execute([$title, $category, $eventDate, $expiresAt, $textBody, $isPinned, $photoPath, $id]);

                if (!empty($old['photo_path']) && $old['photo_path'] !== $photoPath) {
                    deleteLocalPhoto($old['photo_path']);
                }
                jsonOut(['data' => ['id' => $id]]);
            }

            $ins = $pdo->prepare('
                INSERT INTO announcements (title, category, event_date, expires_at, body, is_pinned, photo_path, created_by)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ');
            $ins->execute([$title, $category, $eventDate, $expiresAt, $textBody, $isPinned, $photoPath, $admin['id']]);
            jsonOut(['data' => ['id' => (int)$pdo->lastInsertId()]], 201);
        }

        jsonError('Aksi tidak dikenali.', 400);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
