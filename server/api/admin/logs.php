<?php
// 관리자 활동 기록 — action=list(page)
require __DIR__ . '/_inc.php';
pm_admin();

$per = 50;
$page = max(1, pm_post_int('page'));
$total = (int)pm_query('SELECT COUNT(*) FROM admin_logs')->fetchColumn();
$rows = pm_query('SELECT id, admin_email, action, target, detail, ip, created_at FROM admin_logs ORDER BY id DESC LIMIT ' . $per . ' OFFSET ' . (($page - 1) * $per))->fetchAll();
foreach ($rows as &$r) {
    $r['id'] = (int)$r['id'];
    $r['created_at'] = pm_iso($r['created_at']);
}
pm_json(['items' => $rows, 'total' => $total, 'perPage' => $per]);
