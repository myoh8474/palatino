<?php
// 멤버스 소식(공개 글만) — GET news.php → 목록, GET news.php?id=3 → 글 하나 + 이전 글(prev)·다음 글(next)
require __DIR__ . '/_lib/bootstrap.php';
pm_cors(pm_config()['dev_origins']);

$id = isset($_GET['id']) && ctype_digit((string)$_GET['id']) ? (int)$_GET['id'] : 0;

if ($id) {
    $row = pm_query(
        'SELECT id, category, title, summary, body, cover_path, published_at FROM news WHERE id = ? AND is_published = 1',
        [$id]
    )->fetch();
    $prev = null;
    $next = null;
    if ($row) {
        // 이전 글 = 바로 앞에 쓴 공개 글(번호가 작은 쪽), 다음 글 = 바로 뒤에 쓴 공개 글
        $prev = pm_query('SELECT id, title FROM news WHERE is_published = 1 AND id < ? ORDER BY id DESC LIMIT 1', [$id])->fetch() ?: null;
        $next = pm_query('SELECT id, title FROM news WHERE is_published = 1 AND id > ? ORDER BY id ASC LIMIT 1', [$id])->fetch() ?: null;
        if ($prev) $prev['id'] = (int)$prev['id'];
        if ($next) $next['id'] = (int)$next['id'];
    }
    pm_json(['item' => $row ?: null, 'prev' => $prev, 'next' => $next]);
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
