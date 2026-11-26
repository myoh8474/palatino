<?php
// 팔라티노 멤버스 데이터 창구 설정 — 이 파일을 복사해 config.php 로 저장하고 값을 채웁니다.
// 권장 위치: 사이트 폴더 바깥의 palatino-private/config.php
//   예) 사이트 폴더가 D:\web\palatinomembers 이면 → D:\web\palatino-private\config.php
// (사이트 폴더 안 api/config.php 에 둬도 동작하지만, 새 사이트 파일을 통째로 올릴 때 지워질 수 있습니다.)
// 이 파일에는 DB 비밀번호가 들어가므로 다른 사람에게 보내거나 저장소에 올리지 않습니다.

return [
    // MySQL 접속 정보
    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'palatino',       // DB 이름
        'user' => 'palatino',       // 이 DB만 쓸 수 있는 전용 계정 권장
        'pass' => '여기에_DB_비밀번호',
    ],

    // 신청서 첨부 서류·공지 이미지를 저장할 폴더. 웹에서 직접 열리지 않는 곳이어야 합니다(사이트 폴더 바깥).
    // IIS 앱 풀 계정(IIS_IUSRS)에 이 폴더의 쓰기 권한이 필요합니다.
    'data_dir' => 'D:/web/palatino-data',

    // 아무도 모르는 긴 무작위 문자열 (도배 방지용 IP 암호화에 사용). 한 번 정하면 바꾸지 않습니다.
    'secret' => '여기에_40자_이상_무작위_문자열',

    // 첫 관리자 계정을 만들 때 한 번만 쓰는 열쇠. 계정을 만든 뒤에는 빈 값('')으로 바꿉니다.
    'setup_key' => '',

    // 관리자 화면(담당자 PC에서 실행)이 접속하는 주소. 보통 바꿀 필요 없습니다.
    'admin_origins' => ['http://localhost:4300', 'http://127.0.0.1:4300'],

    // 개발 중 PC에서 사이트를 띄워 시험할 때만 (예: 'http://localhost:3000'). 운영에서는 비워 둡니다.
    'dev_origins' => [],

    // 관리자 자동 로그아웃: 사용하지 않은 지 30분, 로그인 후 최대 12시간
    'session_idle_minutes' => 30,
    'session_max_hours' => 12,
];
