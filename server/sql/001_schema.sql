-- 팔라티노 멤버스 — MySQL 표 구조 (회사 서버용, 2026-11-24)
-- 실행: 빈 DB(utf8mb4)를 만든 뒤 이 파일을 한 번 실행합니다. MySQL 5.7 이상 / MariaDB 10.3 이상.
-- 시각은 모두 UTC로 저장하고, 화면에서 한국 시간으로 바꿔 보여줍니다.

SET NAMES utf8mb4;

-- ───────── 관리자 계정 ─────────
CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(200) NOT NULL,
  name VARCHAR(50) NOT NULL DEFAULT '',
  password_hash VARCHAR(255) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  failed_count INT NOT NULL DEFAULT 0,          -- 연속 로그인 실패 횟수
  locked_until DATETIME NULL,                   -- 실패가 쌓이면 잠시 잠금
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  UNIQUE KEY admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 로그인 상태(토큰). 토큰 원문은 저장하지 않고 해시만 저장합니다.
CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash CHAR(64) NOT NULL PRIMARY KEY,
  admin_id INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL,
  last_seen_at DATETIME NOT NULL,              -- 일정 시간 사용이 없으면 자동 로그아웃
  ip VARCHAR(45) NOT NULL DEFAULT '',
  KEY admin_sessions_admin (admin_id),
  CONSTRAINT admin_sessions_admin_fk FOREIGN KEY (admin_id) REFERENCES admins (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── 신청서 ─────────
-- kind: corporate = 기업 심사 요청(/apply), inquiry = 푸터 상담 접수
-- status: new 접수 / reviewing 검토중 / done 완료 / rejected 반려
CREATE TABLE IF NOT EXISTS applications (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  kind VARCHAR(20) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new',
  category VARCHAR(50) NULL,
  company VARCHAR(100) NOT NULL,
  brand VARCHAR(100) NULL,
  industry VARCHAR(100) NULL,
  name VARCHAR(50) NOT NULL,
  dept VARCHAR(50) NULL,
  position VARCHAR(50) NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(200) NOT NULL,
  message TEXT NULL,
  privacy_agreed_at DATETIME NOT NULL,
  privacy_version VARCHAR(40) NOT NULL,        -- 신청자가 동의한 개인정보 문구의 판
  admin_memo TEXT NULL,
  ip_hash CHAR(64) NOT NULL DEFAULT '',        -- 도배 방지용 (IP 원문은 저장하지 않음)
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  KEY applications_created (created_at),
  KEY applications_kind_status (kind, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 신청서 첨부 서류. 파일은 웹에서 열리지 않는 폴더(설정의 data_dir/applications)에 저장됩니다.
CREATE TABLE IF NOT EXISTS application_files (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  application_id INT UNSIGNED NOT NULL,
  file_key VARCHAR(30) NOT NULL,               -- bizLicense, companyIntro 등
  label VARCHAR(50) NOT NULL DEFAULT '',
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(80) NOT NULL,
  size INT UNSIGNED NOT NULL DEFAULT 0,
  mime VARCHAR(120) NOT NULL DEFAULT '',
  KEY application_files_app (application_id),
  CONSTRAINT application_files_app_fk FOREIGN KEY (application_id) REFERENCES applications (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── 공지사항 · 멤버스 소식 ─────────
CREATE TABLE IF NOT EXISTS news (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(10) NOT NULL DEFAULT '공지',  -- 공지 / 소식
  title VARCHAR(200) NOT NULL,
  summary VARCHAR(500) NULL,
  body MEDIUMTEXT NOT NULL,
  cover_path VARCHAR(80) NULL,                 -- 대표 이미지 파일 이름 (data_dir/media)
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  is_pinned TINYINT(1) NOT NULL DEFAULT 0,
  published_at DATE NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  KEY news_list (is_published, is_pinned, published_at, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── 관리자 활동 기록 ─────────
-- 로그인, 신청서 열람·수정·삭제, 첨부 내려받기, 내보내기, 글 저장·삭제, 계정 변경
CREATE TABLE IF NOT EXISTS admin_logs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  admin_id INT UNSIGNED NULL,
  admin_email VARCHAR(200) NOT NULL DEFAULT '',
  action VARCHAR(40) NOT NULL,
  target VARCHAR(100) NOT NULL DEFAULT '',
  detail VARCHAR(500) NOT NULL DEFAULT '',
  ip VARCHAR(45) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL,
  KEY admin_logs_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
