<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const REPORT_STATUSES = ['menunggu', 'diproses', 'selesai'];
const REPORT_CATEGORIES = ['kebersihan', 'drainase_air', 'infrastruktur_jalan', 'keamanan', 'lainnya'];

function formatReportRow(array $r): array {
    $r['id'] = (int)$r['id'];
    if (isset($r['area_id'])) {
        $r['area_id'] = (int)$r['area_id'];
    }
    if (isset($r['area_name'])) {
        $r['areas'] = ['name' => $r['area_name']];
        unset($r['area_name']);
    }
    if (!empty($r['created_at']) && !str_contains($r['created_at'], 'T')) {
        $r['created_at'] = str_replace(' ', 'T', $r['created_at']) . '+07:00';
    }
    return $r;
}

function formatUpdateRow(array $u): array {
    if (!empty($u['created_at']) && !str_contains($u['created_at'], 'T')) {
        $u['created_at'] = str_replace(' ', 'T', $u['created_at']) . '+07:00';
    }
    return $u;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

try {
    $pdo = getDb();

    if ($method === 'GET') {
        if ($action === 'stats') {
            $row = $pdo->query("
                SELECT
                    COUNT(*) AS total,
                    SUM(status = 'menunggu') AS menunggu,
                    SUM(status = 'diproses') AS diproses,
                    SUM(status = 'selesai')  AS selesai
                FROM reports
            ")->fetch();
            jsonOut([
                'data' => [
                    'total'    => (int)($row['total'] ?? 0),
                    'menunggu' => (int)($row['menunggu'] ?? 0),
                    'diproses' => (int)($row['diproses'] ?? 0),
                    'selesai'  => (int)($row['selesai'] ?? 0),
                ],
            ]);
        }

        if ($action === 'category_stats') {
            requireAdmin();
            $rows = $pdo->query('SELECT category, COUNT(*) AS total FROM reports GROUP BY category')->fetchAll();
            $map = [];
            foreach ($rows as $r) {
                $map[$r['category']] = (int)$r['total'];
            }
            $out = [];
            foreach (REPORT_CATEGORIES as $cat) {
                $out[] = ['category' => $cat, 'total' => $map[$cat] ?? 0];
            }
            jsonOut(['data' => $out]);
        }

        if ($action === 'area_stats') {
            requireAdmin();
            $rows = $pdo->query('
                SELECT a.id AS area_id, a.name AS area_name, COUNT(r.id) AS total
                FROM areas a
                LEFT JOIN reports r ON r.area_id = a.id
                GROUP BY a.id, a.name
                ORDER BY total DESC, a.id ASC
            ')->fetchAll();
            foreach ($rows as &$r) {
                $r['area_id'] = (int)$r['area_id'];
                $r['total'] = (int)$r['total'];
            }
            jsonOut(['data' => $rows]);
        }

        if ($action === 'detail') {
            $code = trim((string)($_GET['code'] ?? ''));
            $id = trim((string)($_GET['id'] ?? ''));

            if ($code !== '') {
                if (!preg_match('/^LP-\d{4}-\d{4,}$/', $code)) {
                    jsonOut(['report' => null, 'updates' => []]);
                }
                $stmt = $pdo->prepare('
                    SELECT r.id, r.code, r.reporter_name, r.area_id, r.category, r.title,
                           r.location_detail, r.incident_date, r.description, r.photo_path,
                           r.status, r.created_at, a.name AS area_name
                    FROM reports r
                    JOIN areas a ON a.id = r.area_id
                    WHERE r.code = ?
                    LIMIT 1
                ');
                $stmt->execute([$code]);
            } elseif ($id !== '' && ctype_digit($id)) {
                $stmt = $pdo->prepare('
                    SELECT r.id, r.code, r.reporter_name, r.area_id, r.category, r.title,
                           r.location_detail, r.incident_date, r.description, r.photo_path,
                           r.status, r.created_at, a.name AS area_name
                    FROM reports r
                    JOIN areas a ON a.id = r.area_id
                    WHERE r.id = ?
                    LIMIT 1
                ');
                $stmt->execute([(int)$id]);
            } else {
                jsonOut(['report' => null, 'updates' => []]);
            }

            $report = $stmt->fetch();
            if (!$report) {
                jsonOut(['report' => null, 'updates' => []]);
            }

            $updStmt = $pdo->prepare('
                SELECT status, note, photo_path, created_at
                FROM report_updates
                WHERE report_id = ?
                ORDER BY created_at ASC, id ASC
            ');
            $updStmt->execute([(int)$report['id']]);
            $updates = array_map('formatUpdateRow', $updStmt->fetchAll());

            jsonOut([
                'report'  => formatReportRow($report),
                'updates' => $updates,
            ]);
        }

        // Default: list dengan filter & paginasi
        $where = [];
        $params = [];

        $status = trim((string)($_GET['status'] ?? ''));
        if ($status !== '' && in_array($status, REPORT_STATUSES, true)) {
            $where[] = 'r.status = ?';
            $params[] = $status;
        }

        $kategori = trim((string)($_GET['kategori'] ?? ''));
        if ($kategori !== '' && in_array($kategori, REPORT_CATEGORIES, true)) {
            $where[] = 'r.category = ?';
            $params[] = $kategori;
        }

        $tanggal = trim((string)($_GET['tanggal'] ?? ''));
        if ($tanggal !== '' && isValidDateISO($tanggal)) {
            $where[] = 'r.incident_date = ?';
            $params[] = $tanggal;
        }

        $q = trim((string)($_GET['q'] ?? ''));
        if ($q !== '') {
            $like = '%' . mb_substr($q, 0, 100) . '%';
            $where[] = '(r.code LIKE ? OR r.reporter_name LIKE ? OR r.title LIKE ? OR r.location_detail LIKE ? OR r.description LIKE ?)';
            array_push($params, $like, $like, $like, $like, $like);
        }

        $whereSql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

        $countStmt = $pdo->prepare("SELECT COUNT(*) FROM reports r $whereSql");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $limit = max(1, min(100, (int)($_GET['limit'] ?? 10)));
        $page = max(1, (int)($_GET['page'] ?? 1));
        $offset = ($page - 1) * $limit;

        $orderSql = ($_GET['order'] ?? '') === 'waiting_priority'
            ? 'ORDER BY r.incident_date ASC, r.created_at ASC'
            : 'ORDER BY r.created_at DESC, r.id DESC';

        $sql = "
            SELECT r.id, r.code, r.reporter_name, r.category, r.title, r.location_detail,
                   r.description, r.photo_path, r.status, r.incident_date, r.created_at,
                   a.name AS area_name
            FROM reports r
            JOIN areas a ON a.id = r.area_id
            $whereSql
            $orderSql
            LIMIT $limit OFFSET $offset
        ";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = array_map('formatReportRow', $stmt->fetchAll());

        jsonOut(['data' => $rows, 'count' => $total]);
    }

    if ($method === 'POST') {
        $body = readJsonBody();

        if ($action === 'update_status') {
            $admin = requireAdmin();
            $reportId = (int)($body['report_id'] ?? 0);
            $status = (string)($body['status'] ?? '');
            $note = isset($body['note']) ? trim((string)$body['note']) : null;
            $photoPath = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

            if ($reportId <= 0 || !in_array($status, REPORT_STATUSES, true)) {
                jsonError('Status tidak valid.', 400);
            }
            if ($note !== null && mb_strlen($note) > 1000) {
                jsonError('Catatan maksimal 1000 karakter.', 400);
            }
            if (!isValidPhotoPath($photoPath)) {
                jsonError('Path foto tidak valid.', 400);
            }

            if ($status === 'menunggu') {
                $finalNote = TEMPLATE_MENUNGGU;
                $finalPhoto = null;
            } else {
                if ($note === null || mb_strlen($note) < 5) {
                    jsonError('Catatan minimal 5 karakter.', 400);
                }
                $finalNote = $note;
                $finalPhoto = $photoPath;
            }

            $pdo->beginTransaction();
            try {
                $chk = $pdo->prepare('SELECT id FROM reports WHERE id = ? LIMIT 1');
                $chk->execute([$reportId]);
                if (!$chk->fetch()) {
                    $pdo->rollBack();
                    jsonError('Laporan tidak ditemukan.', 404);
                }

                $upd = $pdo->prepare('UPDATE reports SET status = ? WHERE id = ?');
                $upd->execute([$status, $reportId]);

                $ins = $pdo->prepare('
                    INSERT INTO report_updates (report_id, status, note, photo_path, admin_id)
                    VALUES (?, ?, ?, ?, ?)
                ');
                $ins->execute([$reportId, $status, $finalNote, $finalPhoto, $admin['id']]);
                $pdo->commit();
            } catch (Throwable $e) {
                if ($pdo->inTransaction()) {
                    $pdo->rollBack();
                }
                throw $e;
            }

            jsonOut(['ok' => true]);
        }

        // Default POST: kirim laporan baru dari Warga
        $reporterName   = trim((string)($body['reporter_name'] ?? ''));
        $areaId         = (int)($body['area_id'] ?? 0);
        $category       = trim((string)($body['category'] ?? ''));
        $title          = trim((string)($body['title'] ?? ''));
        $locationDetail = trim((string)($body['location_detail'] ?? ''));
        $incidentDate   = trim((string)($body['incident_date'] ?? ''));
        $description    = trim((string)($body['description'] ?? ''));
        $photoPath      = isset($body['photo_path']) && $body['photo_path'] !== '' ? (string)$body['photo_path'] : null;

        if (mb_strlen($reporterName) < 3 || mb_strlen($reporterName) > 100) {
            jsonError('Nama pelapor wajib diisi (3–100 karakter).', 400);
        }
        if ($areaId <= 0) {
            jsonError('RT wajib dipilih.', 400);
        }
        if (!in_array($category, REPORT_CATEGORIES, true)) {
            jsonError('Kategori masalah wajib dipilih.', 400);
        }
        if (mb_strlen($title) < 5 || mb_strlen($title) > 120) {
            jsonError('Judul aduan wajib diisi (5–120 karakter).', 400);
        }
        if (mb_strlen($locationDetail) < 3 || mb_strlen($locationDetail) > 150) {
            jsonError('Titik lokasi wajib diisi (3–150 karakter).', 400);
        }
        if (!isValidDateISO($incidentDate) || $incidentDate > todayWib()) {
            jsonError('Tanggal kejadian tidak valid atau di masa depan.', 400);
        }
        if (mb_strlen($description) < 10 || mb_strlen($description) > 2000) {
            jsonError('Deskripsi masalah wajib diisi (10–2000 karakter).', 400);
        }
        if (!isValidPhotoPath($photoPath)) {
            jsonError('Path foto tidak valid.', 400);
        }

        $areaChk = $pdo->prepare('SELECT id FROM areas WHERE id = ? LIMIT 1');
        $areaChk->execute([$areaId]);
        if (!$areaChk->fetch()) {
            jsonError('RT tidak valid.', 400);
        }

        $pdo->beginTransaction();
        try {
            $ins = $pdo->prepare('
                INSERT INTO reports
                    (reporter_name, area_id, category, title, location_detail, incident_date, description, photo_path, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ');
            $ins->execute([
                $reporterName, $areaId, $category, $title, $locationDetail,
                $incidentDate, $description, $photoPath, 'menunggu',
            ]);
            $id = (int)$pdo->lastInsertId();
            $code = sprintf('LP-%s-%04d', date('Y'), $id);

            $pdo->prepare('UPDATE reports SET code = ? WHERE id = ?')->execute([$code, $id]);
            $pdo->prepare('
                INSERT INTO report_updates (report_id, status, note, admin_id)
                VALUES (?, ?, ?, NULL)
            ')->execute([$id, 'menunggu', TEMPLATE_MENUNGGU]);

            $pdo->commit();
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }

        jsonOut(['data' => ['id' => $id, 'code' => $code]], 201);
    }

    jsonError('Metode tidak diizinkan.', 405);
} catch (Throwable $e) {
    error_log($e->getMessage());
    jsonError('Terjadi kesalahan server.', 500);
}
