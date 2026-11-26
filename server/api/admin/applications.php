<?php
// 신청서 관리
// action=list(kind, status, q, page) | get(id) | update(id, status, memo) | delete(id) | export(kind, status, q) | file(file_id)
require __DIR__ . '/_inc.php';
pm_admin();

const PM_PAGE = 20;
const PM_STATUSES = ['new', 'reviewing', 'done', 'rejected'];

// 목록·내보내기 공통 조건
function pm_app_filter()
{
    $where = [];
    $params = [];
    $kind = isset($_POST['kind']) ? (string)$_POST['kind'] : '';
    $status = isset($_POST['status']) ? (string)$_POST['status'] : '';
    $q = pm_post('q', 100);
    if (in_array($kind, ['corporate', 'inquiry'], true)) {
        $where[] = 'kind = ?';
        $params[] = $kind;
    }
    if (in_array($status, PM_STATUSES, true)) {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    if ($q !== null) {
        $where[] = '(company LIKE ? OR brand LIKE ? OR name LIKE ? OR phone LIKE ? OR email LIKE ?)';
        $like = pm_like($q);
        array_push($params, $like, $like, $like, $like, $like);
    }
    return [$where ? 'WHERE ' . implode(' AND ', $where) : '', $params];
}

function pm_app_row(array $r)
{
    $r['id'] = (int)$r['id'];
    foreach (['created_at', 'updated_at', 'privacy_agreed_at'] as $k) {
        if (array_key_exists($k, $r)) $r[$k] = pm_iso($r[$k]);
    }
    unset($r['ip_hash']);
    return $r;
}

function pm_app_files($ids)
{
    if (!$ids) return [];
    $in = implode(',', array_fill(0, count($ids), '?'));
    $rows = pm_query("SELECT id, application_id, file_key, label, original_name, size, mime FROM application_files WHERE application_id IN ($in) ORDER BY id", $ids)->fetchAll();
    $by = [];
    foreach ($rows as $f) {
        $by[(int)$f['application_id']][] = [
            'id' => (int)$f['id'], 'key' => $f['file_key'], 'label' => $f['label'],
            'name' => $f['original_name'], 'size' => (int)$f['size'], 'type' => $f['mime'],
        ];
    }
    return $by;
}

function pm_app_title(array $r)
{
    return '#' . $r['id'] . ' ' . $r['company'];
}

switch (pm_action()) {
    case 'list':
        list($where, $params) = pm_app_filter();
        $page = max(1, pm_post_int('page'));
        $total = (int)pm_query("SELECT COUNT(*) FROM applications $where", $params)->fetchColumn();
        $offset = ($page - 1) * PM_PAGE;
        $rows = pm_query(
            "SELECT id, kind, status, category, company, brand, industry, name, phone, email, created_at
             FROM applications $where ORDER BY created_at DESC, id DESC LIMIT " . PM_PAGE . " OFFSET $offset",
            $params
        )->fetchAll();
        pm_json(['items' => array_map('pm_app_row', $rows), 'total' => $total, 'perPage' => PM_PAGE]);

    case 'get':
        $id = pm_post_int('id');
        $row = pm_query('SELECT * FROM applications WHERE id = ?', [$id])->fetch();
        if (!$row) pm_json(['item' => null]);
        $files = pm_app_files([$id]);
        $item = pm_app_row($row);
        $item['attachments'] = isset($files[$id]) ? $files[$id] : [];
        pm_log('application_view', pm_app_title($row));
        pm_json(['item' => $item]);

    case 'update':
        $id = pm_post_int('id');
        $status = isset($_POST['status']) ? (string)$_POST['status'] : '';
        if (!in_array($status, PM_STATUSES, true)) pm_fail('처리 상태를 다시 선택해 주세요.', 'invalid');
        $memo = pm_post('memo', 5000);
        $row = pm_query('SELECT * FROM applications WHERE id = ?', [$id])->fetch();
        if (!$row) pm_fail('신청서를 찾을 수 없습니다.', 'notfound');
        pm_query('UPDATE applications SET status = ?, admin_memo = ?, updated_at = ? WHERE id = ?', [$status, $memo, pm_now(), $id]);
        pm_log('application_update', pm_app_title($row), $row['status'] !== $status ? "상태 {$row['status']} → $status" : '메모 수정');
        $row = pm_query('SELECT * FROM applications WHERE id = ?', [$id])->fetch();
        $files = pm_app_files([$id]);
        $item = pm_app_row($row);
        $item['attachments'] = isset($files[$id]) ? $files[$id] : [];
        pm_json(['item' => $item]);

    case 'delete':
        $id = pm_post_int('id');
        $row = pm_query('SELECT * FROM applications WHERE id = ?', [$id])->fetch();
        if (!$row) pm_fail('신청서를 찾을 수 없습니다.', 'notfound');
        $stored = pm_query('SELECT stored_name FROM application_files WHERE application_id = ?', [$id])->fetchAll(PDO::FETCH_COLUMN);
        pm_query('DELETE FROM applications WHERE id = ?', [$id]); // 첨부 정보는 함께 지워진다(ON DELETE CASCADE)
        $dir = pm_data_path('applications');
        foreach ($stored as $s) {
            if (preg_match('#^\d{6}/[a-f0-9]{32}\.[a-z0-9]+$#', $s)) @unlink($dir . '/' . $s);
        }
        pm_log('application_delete', pm_app_title($row), '첨부 ' . count($stored) . '개 함께 삭제');
        pm_json();

    case 'export':
        list($where, $params) = pm_app_filter();
        $rows = pm_query("SELECT * FROM applications $where ORDER BY created_at DESC, id DESC LIMIT 5000", $params)->fetchAll();
        $ids = array_map(function ($r) { return (int)$r['id']; }, $rows);
        $files = pm_app_files($ids);
        $items = array_map(function ($r) use ($files) {
            $item = pm_app_row($r);
            $item['attachments'] = isset($files[$item['id']]) ? $files[$item['id']] : [];
            return $item;
        }, $rows);
        pm_log('application_export', count($items) . '건', trim((isset($_POST['kind']) ? $_POST['kind'] : '') . ' ' . (isset($_POST['status']) ? $_POST['status'] : '') . ' ' . (isset($_POST['q']) ? $_POST['q'] : '')));
        pm_json(['items' => $items]);

    case 'file':
        $fid = pm_post_int('file_id');
        $f = pm_query(
            'SELECT f.*, a.company FROM application_files f JOIN applications a ON a.id = f.application_id WHERE f.id = ?',
            [$fid]
        )->fetch();
        if (!$f || !preg_match('#^\d{6}/[a-f0-9]{32}\.[a-z0-9]+$#', $f['stored_name'])) pm_fail('파일을 찾을 수 없습니다.', 'notfound');
        pm_log('file_download', '#' . $f['application_id'] . ' ' . $f['company'], $f['original_name']);
        pm_send_file(pm_data_path('applications') . '/' . $f['stored_name'], $f['original_name'], $f['mime'] ?: 'application/octet-stream');
}
pm_fail('잘못된 요청입니다.');
