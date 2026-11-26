<?php
// 내 계정 — action=me | logout | password(current, next)
require __DIR__ . '/_inc.php';
$me = pm_admin();

switch (pm_action()) {
    case 'me':
        pm_json(['admin' => pm_public_admin($me)]);

    case 'logout':
        pm_query('DELETE FROM admin_sessions WHERE token_hash = ?', [$me['token_hash']]);
        pm_log('logout');
        pm_json();

    case 'password':
        $current = isset($_POST['current']) ? (string)$_POST['current'] : '';
        $next = isset($_POST['next']) ? (string)$_POST['next'] : '';
        $hash = pm_query('SELECT password_hash FROM admins WHERE id = ?', [$me['id']])->fetchColumn();
        if (!password_verify($current, $hash)) pm_fail('현재 비밀번호가 맞지 않습니다.', 'invalid');
        pm_check_password($next);
        pm_query('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash($next, PASSWORD_DEFAULT), $me['id']]);
        // 다른 곳에 남은 로그인은 끊는다
        pm_query('DELETE FROM admin_sessions WHERE admin_id = ? AND token_hash <> ?', [$me['id'], $me['token_hash']]);
        pm_log('password_change');
        pm_json();
}
pm_fail('잘못된 요청입니다.');
