<?php
// 멤버스 소식(공개 글만) — GET news.php → 목록, GET news.php?id=3 → 글 하나
require __DIR__ . '/_lib/bootstrap.php';
pm_cors(pm_config()['dev_origins']);

$id = isset($_GET['id']) && ctype_digit((string)$_GET['id']) ? (int)$_GET['id'] : 0;

if ($id) {
    $row = pm_query(
        'SELECT id, category, title, summary, body, cover_path, published_at FROM news WHERE id = ? AND is_published = 1',
        [$id]
    )->fetch();
    pm_json(['item' => $row ?: null]);
}

$rows = pm_query(
    'SELECT id, category, title, summary, published_at, is_pinned FROM news
     WHERE is_published = 1 ORDER BY is_pinned DESC, id DESC'
)->fetchAll();
foreach ($rows as &$r) {
    $r['id'] = (int)$r['id'];
    $r['is_pinned'] = (bool)$r['is_pinned'];
}
pm_json(['items' => $rows]);
