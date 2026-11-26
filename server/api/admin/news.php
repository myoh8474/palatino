<?php
// 공지·멤버스 소식 관리 — action=list | get(id) | save(id?, 입력값) | delete(id) | upload(file)
require __DIR__ . '/_inc.php';
pm_admin();

function pm_news_row(array $r)
{
    $r['id'] = (int)$r['id'];
    $r['is_published'] = (bool)$r['is_published'];
    $r['is_pinned'] = (bool)$r['is_pinned'];
    foreach (['created_at', 'updated_at'] as $k) {
        if (array_key_exists($k, $r)) $r[$k] = pm_iso($r[$k]);
    }
    return $r;
}

function pm_valid_cover($name)
{
    return is_string($name) && preg_match('/^news-[a-f0-9]{32}\.(jpg|png|webp)$/', $name);
}

function pm_remove_cover($name)
{
    if (pm_valid_cover($name)) @unlink(pm_data_path('media') . '/' . $name);
}

switch (pm_action()) {
    case 'list':
        $rows = pm_query('SELECT id, category, title, is_published, is_pinned, published_at, updated_at FROM news ORDER BY id DESC')->fetchAll();
        pm_json(['items' => array_map('pm_news_row', $rows)]);

    case 'get':
        $row = pm_query('SELECT * FROM news WHERE id = ?', [pm_post_int('id')])->fetch();
        pm_json(['item' => $row ? pm_news_row($row) : null]);

    case 'save':
        $id = pm_post_int('id');
        $category = isset($_POST['category']) && $_POST['category'] === '소식' ? '소식' : '공지';
        $title = pm_post('title', 200, true, '제목');
        $summary = pm_post('summary', 500);
        $body = isset($_POST['body']) && is_string($_POST['body']) ? str_replace("\r\n", "\n", $_POST['body']) : '';
        if (!preg_match('//u', $body) || strlen($body) > 1000000) pm_fail('본문을 다시 확인해 주세요.', 'invalid');
        $cover = pm_post('cover_path', 80);
        if ($cover !== null && !pm_valid_cover($cover)) pm_fail('대표 이미지를 다시 올려 주세요.', 'invalid');
        $date = isset($_POST['published_at']) ? (string)$_POST['published_at'] : '';
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) $date = gmdate('Y-m-d', time() + 9 * 3600);
        $published = pm_post_bool('is_published') ? 1 : 0;
        $pinned = pm_post_bool('is_pinned') ? 1 : 0;
        $now = pm_now();

        if ($id) {
            $old = pm_query('SELECT * FROM news WHERE id = ?', [$id])->fetch();
            if (!$old) pm_fail('글을 찾을 수 없습니다.', 'notfound');
            pm_query('UPDATE news SET category = ?, title = ?, summary = ?, body = ?, cover_path = ?, is_published = ?, is_pinned = ?, published_at = ?, updated_at = ? WHERE id = ?',
                [$category, $title, $summary, $body, $cover, $published, $pinned, $date, $now, $id]);
            if ($old['cover_path'] && $old['cover_path'] !== $cover) pm_remove_cover($old['cover_path']);
            pm_log('news_update', '#' . $id . ' ' . $title, $published ? '공개' : '비공개');
        } else {
            pm_query('INSERT INTO news (category, title, summary, body, cover_path, is_published, is_pinned, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [$category, $title, $summary, $body, $cover, $published, $pinned, $date, $now, $now]);
            $id = (int)pm_db()->lastInsertId();
            pm_log('news_create', '#' . $id . ' ' . $title, $published ? '공개' : '비공개');
        }
        $row = pm_query('SELECT * FROM news WHERE id = ?', [$id])->fetch();
        pm_json(['item' => pm_news_row($row)]);

    case 'delete':
        $id = pm_post_int('id');
        $old = pm_query('SELECT * FROM news WHERE id = ?', [$id])->fetch();
        if (!$old) pm_fail('글을 찾을 수 없습니다.', 'notfound');
        pm_query('DELETE FROM news WHERE id = ?', [$id]);
        pm_remove_cover($old['cover_path']);
        pm_log('news_delete', '#' . $id . ' ' . $old['title']);
        pm_json();

    case 'upload':
        // 대표 이미지: JPG·PNG·WEBP 5MB 이하. 실제 이미지인지 확인한다.
        $file = isset($_FILES['file']) ? $_FILES['file'] : null;
        if (!$file || is_array($file['error']) || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
            pm_fail('이미지를 올리지 못했습니다.', 'invalid');
        }
        if ($file['size'] > 5242880) pm_fail('5MB 이하 이미지만 올릴 수 있습니다.', 'invalid');
        $info = @getimagesize($file['tmp_name']);
        $types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png'];
        if (defined('IMAGETYPE_WEBP')) $types[IMAGETYPE_WEBP] = 'webp';
        if (!$info || !isset($types[$info[2]])) pm_fail('JPG·PNG·WEBP 이미지만 올릴 수 있습니다.', 'invalid');
        $name = 'news-' . pm_random_name($types[$info[2]]);
        if (!move_uploaded_file($file['tmp_name'], pm_data_path('media') . '/' . $name)) pm_fail('이미지를 저장하지 못했습니다.', 'server');
        pm_json(['path' => $name]);
}
pm_fail('잘못된 요청입니다.');
