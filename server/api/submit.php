<?php
// 신청서 접수 — 기업 심사 요청(/apply, kind=corporate)과 푸터 상담 접수(kind=inquiry)
// POST multipart/form-data: 입력값 + 첨부 file_<key> (+ label_<key>)
require __DIR__ . '/_lib/bootstrap.php';
pm_cors(pm_config()['dev_origins']);
pm_require_post();

const PM_MAX_FILE = 10485760; // 10MB
const PM_FILE_TYPES = [
    'pdf' => 'application/pdf',
    'jpg' => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png' => 'image/png',
    'ppt' => 'application/vnd.ms-powerpoint',
    'pptx' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
];

// 자동 입력(봇) 감지용 숨김 칸 — 사람이면 비어 있다
if (!empty($_POST['website'])) pm_fail('접수할 수 없습니다.', 'rejected');

$kind = isset($_POST['kind']) ? $_POST['kind'] : '';
if (!in_array($kind, ['corporate', 'inquiry'], true)) pm_fail('잘못된 신청 종류입니다.', 'invalid');
if (!pm_post_bool('privacyAgreed')) pm_fail('개인정보 수집·이용에 동의해 주세요.', 'invalid');

$f = [
    'category' => pm_post('category', 50),
    'company' => pm_post('company', 100, true, '회사명'),
    'brand' => pm_post('brand', 100),
    'industry' => pm_post('industry', 100),
    'name' => pm_post('name', 50, true, '담당자 이름'),
    'dept' => pm_post('dept', 50),
    'position' => pm_post('position', 50),
    'phone' => pm_post('phone', 20, true, '연락처'),
    'email' => strtolower((string)pm_post('email', 200, true, '이메일')),
    'message' => pm_post('message', 5000),
    'privacy_version' => pm_post('privacyVersion', 40) ?: 'unknown',
];
if (!preg_match('/^[0-9+\- ]{7,20}$/', $f['phone'])) pm_fail('연락처를 다시 확인해 주세요.', 'invalid');
if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $f['email'])) pm_fail('이메일을 다시 확인해 주세요.', 'invalid');

// 도배 방지: 같은 연락처·이메일 10분에 3건, 같은 접속지 10분에 10건
$ipHash = hash('sha256', pm_ip() . '|' . pm_config()['secret']);
$since = pm_now(-600);
$same = pm_query('SELECT COUNT(*) FROM applications WHERE created_at > ? AND (phone = ? OR email = ?)', [$since, $f['phone'], $f['email']])->fetchColumn();
$sameIp = pm_query('SELECT COUNT(*) FROM applications WHERE created_at > ? AND ip_hash = ?', [$since, $ipHash])->fetchColumn();
if ($same >= 3 || $sameIp >= 10) pm_fail('잠시 후 다시 시도해 주세요.', 'rate');

// 첨부 검사 (최대 5개, 10MB, 정해진 형식만)
$uploads = [];
foreach ($_FILES as $field => $file) {
    if (!preg_match('/^file_([A-Za-z]{1,30})$/', $field, $m)) continue;
    if (is_array($file['error'])) pm_fail('첨부 파일 정보가 올바르지 않습니다.', 'invalid');
    if ($file['error'] === UPLOAD_ERR_NO_FILE) continue;
    if ($file['error'] === UPLOAD_ERR_INI_SIZE || $file['error'] === UPLOAD_ERR_FORM_SIZE || $file['size'] > PM_MAX_FILE) {
        pm_fail('첨부 파일은 10MB 이하만 올릴 수 있습니다.', 'invalid');
    }
    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) pm_fail('첨부 파일을 올리지 못했습니다. 다시 시도해 주세요.', 'invalid');
    $ext = pm_ext($file['name']);
    if (!array_key_exists($ext, PM_FILE_TYPES)) pm_fail('첨부 파일 형식을 확인해 주세요. (PDF · PPT · JPG · PNG)', 'invalid');
    $label = pm_post('label_' . $m[1], 50) ?: '';
    $original = preg_replace('/[\x00-\x1F\x7F\\\\\/:*?"<>|]/u', '_', (string)$file['name']);
    if ($original === '' || !preg_match('//u', $original)) $original = $m[1] . '.' . $ext;
    $uploads[] = [
        'key' => $m[1], 'label' => $label, 'tmp' => $file['tmp_name'], 'ext' => $ext,
        'original' => pm_cut($original, 200), 'size' => (int)$file['size'],
    ];
}
if (count($uploads) > 5) pm_fail('첨부 파일이 너무 많습니다.', 'invalid');

// 저장: 신청서 → 파일 이동 → 파일 정보. 중간에 실패하면 모두 되돌린다.
$db = pm_db();
$moved = [];
$now = pm_now();
try {
    $db->beginTransaction();
    pm_query(
        'INSERT INTO applications (kind, status, category, company, brand, industry, name, dept, position, phone, email, message,
            privacy_agreed_at, privacy_version, ip_hash, created_at, updated_at)
         VALUES (?, \'new\', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [$kind, $f['category'], $f['company'], $f['brand'], $f['industry'], $f['name'], $f['dept'], $f['position'],
            $f['phone'], $f['email'], $f['message'], $now, $f['privacy_version'], $ipHash, $now, $now]
    );
    $id = (int)$db->lastInsertId();

    if ($uploads) {
        $month = gmdate('Ym');
        $dir = pm_data_path('applications/' . $month);
        foreach ($uploads as $u) {
            $stored = pm_random_name($u['ext']);
            if (!move_uploaded_file($u['tmp'], $dir . '/' . $stored)) throw new RuntimeException('move failed');
            $moved[] = $dir . '/' . $stored;
            pm_query(
                'INSERT INTO application_files (application_id, file_key, label, original_name, stored_name, size, mime) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [$id, $u['key'], $u['label'], $u['original'], $month . '/' . $stored, $u['size'], PM_FILE_TYPES[$u['ext']]]
            );
        }
    }
    $db->commit();
} catch (Throwable $e) {
    if ($db->inTransaction()) $db->rollBack();
    foreach ($moved as $p) @unlink($p);
    error_log('[palatino-api] submit failed: ' . $e->getMessage());
    pm_fail('접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'server');
}

pm_json(['id' => $id]);
