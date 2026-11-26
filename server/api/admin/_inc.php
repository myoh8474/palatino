<?php
// 관리자 창구 공통 — 담당자 PC의 관리자 화면(http://localhost:4300)에서만 부른다.
// 모든 요청은 POST(form-data)이며 로그인 토큰을 token 칸으로 보낸다.
// (헤더 대신 form 칸으로 보내면 브라우저 사전 확인 요청(OPTIONS)이 생기지 않아 IIS 설정을 건드릴 필요가 없다)
// 권장: IIS에서 이 폴더(/api/admin)를 회사 IP에서만 열리도록 제한한다.
require dirname(__DIR__) . '/_lib/bootstrap.php';
pm_cors(array_merge(pm_config()['admin_origins'], pm_config()['dev_origins']));
pm_require_post();

const PM_MIN_PASSWORD = 10;

function pm_token_hash($token)
{
    return hash('sha256', $token);
}

// 로그인한 관리자 확인. 아니면 code=auth 로 거절 → 화면이 로그인 창을 띄운다.
function pm_admin()
{
    static $admin = null;
    if ($admin) return $admin;
    $token = isset($_POST['token']) ? (string)$_POST['token'] : '';
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) pm_fail('로그인이 필요합니다.', 'auth');
    $c = pm_config();
    $row = pm_query(
        'SELECT s.token_hash, s.created_at, s.last_seen_at, a.id, a.email, a.name
         FROM admin_sessions s JOIN admins a ON a.id = s.admin_id
         WHERE s.token_hash = ? AND a.is_active = 1',
        [pm_token_hash($token)]
    )->fetch();
    $idleLimit = pm_now(-60 * (int)$c['session_idle_minutes']);
    $maxLimit = pm_now(-3600 * (int)$c['session_max_hours']);
    if (!$row || $row['last_seen_at'] < $idleLimit || $row['created_at'] < $maxLimit) {
        if ($row) pm_query('DELETE FROM admin_sessions WHERE token_hash = ?', [$row['token_hash']]);
        pm_fail('로그인 시간이 지났습니다. 다시 로그인해 주세요.', 'auth');
    }
    pm_query('UPDATE admin_sessions SET last_seen_at = ? WHERE token_hash = ?', [pm_now(), $row['token_hash']]);
    $admin = ['id' => (int)$row['id'], 'email' => $row['email'], 'name' => $row['name'], 'token_hash' => $row['token_hash']];
    return $admin;
}

// 새 로그인 토큰 발급 (원문은 화면에만, DB에는 해시)
function pm_issue_token($adminId)
{
    $token = bin2hex(random_bytes(32));
    $now = pm_now();
    pm_query('INSERT INTO admin_sessions (token_hash, admin_id, created_at, last_seen_at, ip) VALUES (?, ?, ?, ?, ?)',
        [pm_token_hash($token), $adminId, $now, $now, pm_ip()]);
    pm_query('UPDATE admins SET last_login_at = ?, failed_count = 0, locked_until = NULL WHERE id = ?', [$now, $adminId]);
    // 오래된 로그인 정리
    pm_query('DELETE FROM admin_sessions WHERE created_at < ?', [pm_now(-3600 * (int)pm_config()['session_max_hours'])]);
    return $token;
}

// 활동 기록
function pm_log($action, $target = '', $detail = '', $admin = null)
{
    $admin = $admin ?: pm_admin();
    pm_query('INSERT INTO admin_logs (admin_id, admin_email, action, target, detail, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [$admin['id'] ?: null, $admin['email'], $action, pm_cut((string)$target, 100), pm_cut((string)$detail, 500), pm_ip(), pm_now()]);
}

function pm_action()
{
    return isset($_POST['action']) ? (string)$_POST['action'] : '';
}

function pm_check_password($password)
{
    if (strlen($password) < PM_MIN_PASSWORD) pm_fail('비밀번호는 ' . PM_MIN_PASSWORD . '자 이상으로 정해 주세요.', 'invalid');
    if (!preg_match('/[A-Za-z]/', $password) || !preg_match('/[0-9]/', $password)) {
        pm_fail('비밀번호에 영문과 숫자를 함께 넣어 주세요.', 'invalid');
    }
}

function pm_public_admin(array $a)
{
    return ['id' => (int)$a['id'], 'email' => $a['email'], 'name' => $a['name']];
}
