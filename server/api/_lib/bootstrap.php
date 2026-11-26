<?php
// 팔라티노 멤버스 데이터 창구 — 공통 기능 (설정 읽기, DB 연결, 응답, 입력 검사)
// PHP 7.2 이상. 필요한 확장: pdo_mysql, json (fileinfo는 있으면 사용)
//
// 응답은 항상 JSON이며 오류도 HTTP 200 + { ok:false, error, code } 로 돌려준다.
// (IIS가 4xx/5xx 응답을 자체 오류 페이지로 바꾸는 설정이어도 화면에 정확한 안내가 가도록)

error_reporting(E_ALL);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

set_exception_handler(function ($e) {
    error_log('[palatino-api] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    pm_fail('처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'server');
});

// ───────── 설정 ─────────
// config.php 위치(앞에서부터 찾음):
//  1) 환경변수 PALATINO_CONFIG 에 적힌 경로
//  2) 사이트 폴더 바깥: (사이트 폴더의 상위)/palatino-private/config.php  ← 권장 (사이트 파일을 통째로 바꿔도 안전)
//  3) api/config.php
function pm_config()
{
    static $config = null;
    if ($config !== null) return $config;
    $candidates = array_filter([
        getenv('PALATINO_CONFIG') ?: null,
        dirname(__DIR__, 3) . '/palatino-private/config.php',
        dirname(__DIR__) . '/config.php',
    ]);
    foreach ($candidates as $file) {
        if (is_file($file)) {
            $config = require $file;
            break;
        }
    }
    if (!is_array($config)) {
        error_log('[palatino-api] config.php not found');
        pm_fail('서버 설정 파일이 없습니다. 설치 안내를 확인해 주세요.', 'config');
    }
    $config += [
        'admin_origins' => ['http://localhost:4300', 'http://127.0.0.1:4300'],
        'dev_origins' => [],
        'secret' => '',
        'setup_key' => '',
        'session_idle_minutes' => 30,
        'session_max_hours' => 12,
    ];
    return $config;
}

// ───────── DB ─────────
function pm_db()
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = pm_config()['db'];
    $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['host'], isset($c['port']) ? $c['port'] : 3306, $c['name']);
    $pdo = new PDO($dsn, $c['user'], $c['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $pdo->exec("SET time_zone = '+00:00'");
    return $pdo;
}

function pm_query($sql, array $params = [])
{
    $st = pm_db()->prepare($sql);
    $st->execute($params);
    return $st;
}

// ───────── 응답 ─────────
function pm_json(array $data = [])
{
    echo json_encode(['ok' => true] + $data, JSON_UNESCAPED_UNICODE);
    exit;
}

function pm_fail($message, $code = 'error')
{
    if (!headers_sent()) header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => false, 'error' => $message, 'code' => $code], JSON_UNESCAPED_UNICODE);
    exit;
}

// 다른 주소에서 오는 요청 허용 (관리자 화면은 PC의 http://localhost:4300 에서 열림)
function pm_cors(array $origins)
{
    $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
    if ($origin !== '' && in_array($origin, $origins, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }
}

function pm_require_post()
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') pm_fail('잘못된 요청입니다.', 'method');
}

// ───────── 시간 (DB는 UTC) ─────────
function pm_now($offsetSeconds = 0)
{
    return gmdate('Y-m-d H:i:s', time() + $offsetSeconds);
}

// "2026-11-24 05:00:00" → "2026-11-24T05:00:00Z"
function pm_iso($dt)
{
    return $dt ? str_replace(' ', 'T', $dt) . 'Z' : null;
}

function pm_ip()
{
    return isset($_SERVER['REMOTE_ADDR']) ? substr($_SERVER['REMOTE_ADDR'], 0, 45) : '';
}

// ───────── 입력 ─────────
function pm_len($s)
{
    return preg_match_all('/./us', $s);
}

// 글자 수(한글 1자 = 1)로 자르기
function pm_cut($s, $max)
{
    return pm_len($s) > $max ? implode('', array_slice(preg_split('//u', $s, -1, PREG_SPLIT_NO_EMPTY), 0, $max)) : $s;
}

// POST 값 하나: 앞뒤 공백 제거, 길이 검사. 비어 있으면 null
function pm_post($key, $max, $required = false, $label = '')
{
    // 브라우저는 여러 줄 입력의 줄바꿈을 \r\n 으로 보낸다 → \n 으로 통일
    $v = isset($_POST[$key]) && is_string($_POST[$key]) ? trim(str_replace("\r\n", "\n", $_POST[$key])) : '';
    if ($v === '') {
        if ($required) pm_fail(($label ?: '필수 항목') . '을(를) 입력해 주세요.', 'invalid');
        return null;
    }
    if (!preg_match('//u', $v)) pm_fail('입력 내용을 다시 확인해 주세요.', 'invalid');
    if (pm_len($v) > $max) pm_fail(($label ?: '입력 내용') . '이(가) 너무 깁니다.', 'invalid');
    return $v;
}

function pm_post_int($key)
{
    $v = isset($_POST[$key]) ? $_POST[$key] : '';
    return ctype_digit((string)$v) ? (int)$v : 0;
}

function pm_post_bool($key)
{
    $v = isset($_POST[$key]) ? strtolower((string)$_POST[$key]) : '';
    return in_array($v, ['1', 'true', 'on', 'yes'], true);
}

function pm_like($term)
{
    return '%' . addcslashes($term, '%_\\') . '%';
}

// ───────── 파일 ─────────
// 웹에서 열리지 않는 데이터 폴더 아래 경로 (필요하면 만든다)
function pm_data_path($sub)
{
    $base = rtrim(str_replace('\\', '/', pm_config()['data_dir']), '/');
    $dir = $base . '/' . trim($sub, '/');
    if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
        throw new RuntimeException('cannot create data dir: ' . $dir);
    }
    return $dir;
}

function pm_random_name($ext)
{
    return bin2hex(random_bytes(16)) . '.' . $ext;
}

function pm_ext($filename)
{
    return strtolower(preg_replace('/[^a-z0-9]/i', '', pathinfo($filename, PATHINFO_EXTENSION)));
}

function pm_mime($path, $fallback)
{
    if (function_exists('finfo_open')) {
        $f = finfo_open(FILEINFO_MIME_TYPE);
        $m = finfo_file($f, $path);
        finfo_close($f);
        if ($m) return $m;
    }
    return $fallback;
}

// 파일을 내려보낸다 (JSON 대신)
function pm_send_file($path, $downloadName, $mime, $inline = false, $cacheSeconds = 0)
{
    if (!is_file($path)) pm_fail('파일을 찾을 수 없습니다.', 'notfound');
    header_remove('Content-Type');
    header('Content-Type: ' . $mime);
    header('Content-Length: ' . filesize($path));
    if ($cacheSeconds > 0) {
        header_remove('Cache-Control');
        header('Cache-Control: public, max-age=' . $cacheSeconds);
    }
    if ($downloadName !== null) {
        $ascii = preg_replace('/[^A-Za-z0-9._-]/', '_', $downloadName);
        header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment') . '; filename="' . $ascii . '"; filename*=UTF-8\'\'' . rawurlencode($downloadName));
    }
    readfile($path);
    exit;
}
