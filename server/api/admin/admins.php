<?php
// 관리자 계정 관리 — action=list | create(email, name, password) | set_active(id, active) | reset_password(id, password)
require __DIR__ . '/_inc.php';
$me = pm_admin();

switch (pm_action()) {
    case 'list':
        $rows = pm_query('SELECT id, email, name, is_active, last_login_at, created_at, locked_until FROM admins ORDER BY id')->fetchAll();
        $now = pm_now();
        $items = array_map(function ($r) use ($now) {
            return [
                'id' => (int)$r['id'], 'email' => $r['email'], 'name' => $r['name'],
                'is_active' => (bool)$r['is_active'],
                'is_locked' => $r['locked_until'] && $r['locked_until'] > $now,
                'last_login_at' => pm_iso($r['last_login_at']), 'created_at' => pm_iso($r['created_at']),
            ];
        }, $rows);
        pm_json(['items' => $items, 'me' => $me['id']]);

    case 'create':
        $email = strtolower((string)pm_post('email', 200, true, '이메일'));
        if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email)) pm_fail('이메일을 다시 확인해 주세요.', 'invalid');
        $name = pm_post('name', 50, true, '이름');
        $password = isset($_POST['password']) ? (string)$_POST['password'] : '';
        pm_check_password($password);
        if (pm_query('SELECT id FROM admins WHERE email = ?', [$email])->fetch()) pm_fail('이미 등록된 이메일입니다.', 'invalid');
        pm_query('INSERT INTO admins (email, name, password_hash, is_active, created_at) VALUES (?, ?, ?, 1, ?)',
            [$email, $name, password_hash($password, PASSWORD_DEFAULT), pm_now()]);
        pm_log('admin_create', $email, $name);
        pm_json();

    case 'set_active':
        $id = pm_post_int('id');
        $active = pm_post_bool('active');
        if ($id === $me['id'] && !$active) pm_fail('내 계정은 사용 중지할 수 없습니다.', 'invalid');
        $email = pm_query('SELECT email FROM admins WHERE id = ?', [$id])->fetchColumn();
        if (!$email) pm_fail('계정을 찾을 수 없습니다.', 'notfound');
        pm_query('UPDATE admins SET is_active = ?, failed_count = 0, locked_until = NULL WHERE id = ?', [$active ? 1 : 0, $id]);
        if (!$active) pm_query('DELETE FROM admin_sessions WHERE admin_id = ?', [$id]);
        pm_log($active ? 'admin_activate' : 'admin_deactivate', $email);
        pm_json();

    case 'reset_password':
        $id = pm_post_int('id');
        $password = isset($_POST['password']) ? (string)$_POST['password'] : '';
        pm_check_password($password);
        $email = pm_query('SELECT email FROM admins WHERE id = ?', [$id])->fetchColumn();
        if (!$email) pm_fail('계정을 찾을 수 없습니다.', 'notfound');
        pm_query('UPDATE admins SET password_hash = ?, failed_count = 0, locked_until = NULL WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $id]);
        pm_query('DELETE FROM admin_sessions WHERE admin_id = ? AND token_hash <> ?', [$id, $me['token_hash']]);
        pm_log('admin_reset_password', $email);
        pm_json();
}
pm_fail('잘못된 요청입니다.');
