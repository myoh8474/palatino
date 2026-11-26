<?php
// 첫 관리자 계정 만들기 — 관리자가 한 명도 없고, config.php 의 setup_key 와 같은 열쇠를 넣었을 때만 동작한다.
// action=status → { needsSetup }, action=create → setup_key, email, name, password → token
require __DIR__ . '/_inc.php';

$count = (int)pm_query('SELECT COUNT(*) FROM admins')->fetchColumn();

if (pm_action() === 'status') pm_json(['needsSetup' => $count === 0]);

if (pm_action() !== 'create') pm_fail('잘못된 요청입니다.');
if ($count > 0) pm_fail('이미 관리자 계정이 있습니다. 로그인해 주세요.', 'done');

$key = (string)pm_config()['setup_key'];
$given = isset($_POST['setup_key']) ? (string)$_POST['setup_key'] : '';
if ($key === '' || !hash_equals($key, $given)) pm_fail('설치 열쇠가 맞지 않습니다. 서버 담당자에게 확인해 주세요.', 'setup_key');

$email = strtolower((string)pm_post('email', 200, true, '이메일'));
if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email)) pm_fail('이메일을 다시 확인해 주세요.', 'invalid');
$name = pm_post('name', 50, true, '이름');
$password = isset($_POST['password']) ? (string)$_POST['password'] : '';
pm_check_password($password);

pm_query('INSERT INTO admins (email, name, password_hash, is_active, created_at) VALUES (?, ?, ?, 1, ?)',
    [$email, $name, password_hash($password, PASSWORD_DEFAULT), pm_now()]);
$id = (int)pm_db()->lastInsertId();
$token = pm_issue_token($id);
pm_log('admin_setup', $email, '첫 관리자 계정 생성', ['id' => $id, 'email' => $email]);
pm_json(['token' => $token, 'admin' => ['id' => $id, 'email' => $email, 'name' => $name]]);
