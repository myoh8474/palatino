<?php
// 공지 대표 이미지 보여주기 — GET media.php?f=news-(32자).jpg
// 이미지는 웹에서 직접 열리지 않는 데이터 폴더에 있고, 이 파일을 거쳐서만 보인다(올린 파일이 실행될 위험 없음).
require __DIR__ . '/_lib/bootstrap.php';

$f = isset($_GET['f']) ? (string)$_GET['f'] : '';
if (!preg_match('/^news-[a-f0-9]{32}\.(jpg|png|webp)$/', $f, $m)) {
    pm_fail('파일을 찾을 수 없습니다.', 'notfound');
}
$types = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'];
pm_send_file(pm_data_path('media') . '/' . $f, null, $types[$m[1]], true, 31536000);
