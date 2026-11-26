<?php
// 대시보드 — 새 신청·검토중 수, 공개/비공개 글 수, 최근 신청 5건
require __DIR__ . '/_inc.php';
pm_admin();

$count = function ($sql) {
    return (int)pm_query($sql)->fetchColumn();
};
$recent = pm_query('SELECT id, kind, status, company, name, created_at FROM applications ORDER BY created_at DESC, id DESC LIMIT 5')->fetchAll();
foreach ($recent as &$r) $r['created_at'] = pm_iso($r['created_at']);

pm_json([
    'stats' => [
        'fresh' => $count("SELECT COUNT(*) FROM applications WHERE status = 'new'"),
        'reviewing' => $count("SELECT COUNT(*) FROM applications WHERE status = 'reviewing'"),
        'published' => $count('SELECT COUNT(*) FROM news WHERE is_published = 1'),
        'drafts' => $count('SELECT COUNT(*) FROM news WHERE is_published = 0'),
    ],
    'recent' => $recent,
]);
