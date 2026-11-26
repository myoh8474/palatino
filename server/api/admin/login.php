<?php
// 관리자 로그인 — email, password → token
// 5번 연속 틀리면 15분 잠금. 계정이 없을 때도 같은 안내(어떤 이메일이 등록됐는지 알 수 없게).
require __DIR__ . '/_inc.php';

$email = strtolower((string)pm_post('email', 200, true, '이메일'));
$password = isset($_POST['password']) ? (string)$_POST['password'] : '';
$wrong = '이메일 또는 비밀번호가 올바르지 않습니다.';

$a = pm_query('SELECT * FROM admins WHERE email = ?', [$email])->fetch();
if (!$a) {
    password_hash($password, PASSWORD_DEFAULT); // 계정이 있을 때와 응답 시간을 비슷하게 맞춘다
    pm_log('login_fail', $email, '등록되지 않은 이메일', ['id' => null, 'email' => $email]);
    pm_fail($wrong, 'login');
}
if (!(int)$a['is_active']) {
    pm_log('login_fail', $email, '사용 중지된 계정', ['id' => (int)$a['id'], 'email' => $email]);
    pm_fail($wrong, 'login');
}
if ($a['locked_until'] && $a['locked_until'] > pm_now()) {
    pm_fail('로그인을 여러 번 실패해 잠시 잠겼습니다. 15분 뒤 다시 시도해 주세요.', 'locked');
}
if (!password_verify($password, $a['password_hash'])) {
    $count = (int)$a['failed_count'] + 1;
    if ($count >= 5) {
        pm_query('UPDATE admins SET failed_count = 0, locked_until = ? WHERE id = ?', [pm_now(900), $a['id']]);
        pm_log('login_lock', $email, '5회 실패로 15분 잠금', ['id' => (int)$a['id'], 'email' => $email]);
    } else {
        pm_query('UPDATE admins SET failed_count = ? WHERE id = ?', [$count, $a['id']]);
        pm_log('login_fail', $email, '비밀번호 틀림 ' . $count . '회', ['id' => (int)$a['id'], 'email' => $email]);
    }
    pm_fail($wrong, 'login');
}

if (password_needs_rehash($a['password_hash'], PASSWORD_DEFAULT)) {
    pm_query('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $a['id']]);
}
$token = pm_issue_token((int)$a['id']);
pm_log('login', $email, '', ['id' => (int)$a['id'], 'email' => $email]);
pm_json(['token' => $token, 'admin' => pm_public_admin($a)]);
