# 이미지 교체 안내

사이트의 모든 이미지는 이 폴더의 **정해진 파일 이름**으로 연결되어 있습니다.
같은 이름의 파일로 덮어쓰기만 하면 코드 수정 없이 바로 바뀝니다. (개발 서버에서는 새로고침)

- 2026-10-16 기준 대부분의 자리에 사용자 제공 이미지·AI 생성 이미지가 들어가 있습니다(같은 사진을 여러 페이지에서 재사용). **모두 임시안이며 출처·라이선스 확정 필요** — 원본은 `img/originals/`, 받은 사진 목록은 `docs/changelog.md` 2026-10-16 항목 참고.
- 아직 SAMPLE이거나 비어 있는 자리: 심사위원 사진 `certification/organization/04_judge-1~4`(4장 모두 AI 생성 임시 인물 — 실제 위원·본인 동의 사진으로 교체), 기업멤버 상세 `members/{slug}/*`(실제 회원사 이미지만), 사용하지 않는 `banners/*`, `certification/overview/03_process-1~5`.
- 파일을 지우면 그 자리에 회색 박스와 `[이미지] 용도 · 비율` 라벨이 보입니다.
- 형식은 `.jpg`. 권장 크기보다 크면 용량만 늘어나니 가로 기준으로 맞춰 주세요.
- `.png`로 저장해도 화면에는 나옵니다(같은 이름 `.jpg`가 없을 때 `.png`를 불러옴). 다만 용량이 크므로 `npm run images:png`를 실행해 웹용 `.jpg`로 바꿔 주세요. 원본은 `img/originals/`로 옮겨집니다. 같은 이름의 `.jpg`와 `.png`가 함께 있으면 `.jpg`가 보입니다.
- 영상: 메인 히어로는 같은 이름의 `.mp4`(`main/01_hero.mp4`)를 넣으면 영상이 우선 재생되고, 없으면 `.jpg`가 보입니다.
- 샘플을 다시 만들려면: `python3 scripts/sample-images.py` (이미 있는 파일은 건드리지 않음)

## 브랜드 (`brand/`)
| 파일 | 용도 | 크기 |
|---|---|---|
| brand/logo.png | 헤더 로고 (밝은 바탕: 검은 엠블럼·PALATINO + 골드 MEMBERS, 2026-11-26 새 로고) — 원본 `img/originals/brand/logo.png`(1782×496, 투명 배경), 여백을 잘라 높이 240px로 줄임. 이전 로고 원본 `img/originals/brand/logo_old-2026-10.png` | 1000×240 (표시 높이 PC 52px · 휴대폰 40px) |
| brand/logo-white.png | 히어로 위 투명 헤더·전체메뉴·푸터 로고 (어두운 바탕: 검은 부분 → 흰색, 골드 MEMBERS → 밝은 골드 --accent-light #D4B27C, logo.png에서 변환) | 1000×240 |
| brand/og.jpg | 카카오톡·SNS 공유 미리보기 (브라운 바탕 + 흰 로고, `node scripts/make-seo-images.cjs`로 생성 — 탭 아이콘 `app/icon.png`·`app/favicon.ico`·`app/apple-icon.png`도 같은 스크립트) | 1200×630 |
| brand/emblem.png | 엠블럼 (PALATINO MEMBERS · 왕관 기둥) — 원본 `img/originals/brand/emblem.png` | 600×801 |

## 메인 (`/`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| main/01_hero.jpg (+ .mp4) | 히어로 메인 비주얼 (2026-11-30 교체: 해 질 녘 유리 외벽 건물을 올려다본 사진, 원본 `img/originals/main/01_hero_building.jpg` 6000×3360 → 2560×1434 최적화. 화면 비율에 따라 위아래 또는 좌우가 잘림. 이전 대리석 갤러리 원본 `01_hero_gallery.jpg` 보관. [확정 필요: 이 사진의 사용 권한·출처] `.png`는 불러오지 않으니 `.jpg`로 넣을 것) | 16:9 이상 | 2560×1086 |
| main/02_about-bg.jpg | 팔라티노 멤버스란? 배경 — 연한 베이지 바탕의 흰 물결 선 (사용자 제공, 원본 `img/originals/main/02_about-bg_wave.jpg` 1000×707. 위 왼쪽의 샘플 제목·로고는 잘라냄, 원본이 작아 확대 시 선이 깨져 흐림 처리. 출처: [확정 필요: 출처·라이선스 — 스톡 미리보기 이미지로 보임]) | 16:9 | 1920×1080 |
| main/03_brand-band.jpg | (현재 미사용) 이전 팔라티노 멤버스란? 배경 — 어두운 갤러리의 업종별 오브제 (AI 생성(Gemini), 원본 `img/originals/main/03_brand-band_gallery.png`) | 16:9 | 1920×1080 |
| main/04_member-1.jpg ~ 04_member-8.jpg | 기업회원 캐러셀 — 업종 이미지 (1~8 모두 AI 생성 업종 분위기 이미지(Gemini), 회원사 실제 이미지로 교체 예정. 원본 `img/originals/main/members/`. 높이는 화면 높이의 36%로 맞춰 잘림) | 1:1 | 840×840 |
| main/05_benefit-corporate.jpg | 멤버스 혜택 — 좌우 분할 쇼케이스 배경(기업멤버 쪽 선택 시 전체 배경, 기본). 무대 위에서 트로피를 건네는 두 사람 (14번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 4:3 | 1600×1200 |
| main/05_benefit-club.jpg | 멤버스 혜택 — 좌우 분할 쇼케이스 배경(팔라티노 플랫폼 쪽). 조명 비친 라운지와 의자 (7번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 4:3 | 1600×1200 |
| main/07_criteria-1.jpg ~ 07_criteria-4.jpg | 심사 기준 4칸 이미지 — 1 금색 단상과 커튼 → 프리미엄(8번) · 2 창가의 빈 의자 → 철학(5번) · 3 쇼룸의 사람들 → 시장신뢰(기존) · 4 금색 큐브를 든 손 → 고유성(3번). 화면 순서는 철학·프리미엄·고유성·시장신뢰, 배정은 `app/data/criteria.js`의 img. 새 사진은 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스] | 4:3 | 1200×900 |
| main/08_principle-1.jpg ~ 08_principle-3.jpg | 철학 — 겹쳐 쌓이는 원칙 카드 이미지 (1 심사: 돋보기로 서류 검토 · 2 지위: 조명 받은 흰 의자 하나 · 3 매년 다시: 높아지는 화살표, 임시안). 사용자 제공 이미지, 원본 `img/originals/main/`, 출처: [확정 필요: 출처·라이선스] | 5:3 | 1500×900 |
| main/09_cta-corporate.jpg, 09_cta-club.jpg | 메인 맨 아래 카드 배경 (기업멤버(기업 심사 요청): 정장 차림의 악수(15번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) · 팔라티노 플랫폼 안내: 라운지 인테리어(기존)). 메인 전용 | 16:9 | 1600×900 |

| certification/overview/04_cycle-bg.jpg | 선정 주기와 자격 — 배너 배경, 노을 속 높아지는 화살표 (메인 원칙 카드 3과 같은 사진) | 9:4 | 1440×640 |
2026-10-12 레이아웃 변경으로 서브페이지의 와이드 이미지(`banners/*`, `*/02_about`, `about/02_origin`, `benefit/*`)는 21:9로 잘려 보이며,
`certification/overview/03_process-1~5`는 현재 쓰이지 않습니다.

## 서브페이지 상단 비주얼 (메뉴 그룹별)
| 파일 | 메뉴 | 권장 크기 |
|---|---|---|
| visuals/about-intro.jpg | 팔라티노 소개 상단 비주얼 — 크림색 석조 아치, 둥근 천창 세 개, 가운데 대계단과 양옆 계단·금색 손잡이 (2026-11-30 다시 교체, 사용자 제공, 원본 `img/originals/visuals/about-intro_arch-skylights.png` 2730×1536 → 가운데 2300×1294로 잘라 1920×1080. 원본 오른쪽 아래의 ✦ 표시(생성형 AI 이미지 표시로 보임)는 잘라서 뺌. 출처: [확정 필요: 생성 도구·사용 조건]. 이전 루브르 계단 사진은 `about-intro_grand-staircase.jpg`) | 16:9 | 1920×1080 |
| visuals/certification-overview.jpg | 인증개요 인트로 — 돋보기로 서류를 살펴보는 정장 차림 (메인 원칙 카드 1과 같은 사진) | 1920×1080 |
| visuals/certification-organization.jpg | 인증조직 페이지 전용 인트로 (`SubIntro image` 속성, 원본 `img/certification_organization.jpg` 중앙 크롭, 출처: [확정 필요: 출처·라이선스]) | 1920×1080 |
| visuals/partners-premium-institute.jpg | 한국프리미엄브랜드진흥원 상단 비주얼 — 회의 테이블과 검은 의자들, 흐린 배경 (2026-11-30 교체, 사용자 제공, 원본 `img/originals/visuals/partners-premium-institute_meeting-chairs.jpg` 7799×4387, 출처: [확정 필요: 출처·라이선스]) | 1920×1080 |
| visuals/partners-topbrand.jpg | 탑브랜드협회 페이지 전용 인트로 (`SubIntro image` 속성) — 흰 콘크리트 아트리움, 곡선 난간과 간접 조명 (2026-11-30 교체, 사용자 제공, 원본 `img/originals/visuals/partners-topbrand_white-atrium.jpg` 5756×3837, 출처: [확정 필요: 출처·라이선스]. 이전 원본 `partners-topbrand_src.jpg` 보관) | 1920×1080 |
| visuals/partners-international-management.jpg | 한국경제인협회 국제경영원 상단 비주얼 — 저녁 무렵 불 켜진 사무실 건물 외벽 (2026-11-30 교체. 촬영 Davide Cantelli, **CC0**(Unsplash 2016년 게시분, 출처 표기 의무 없음), 위키미디어 공용 https://commons.wikimedia.org/wiki/File:Warm_light_in_office_building_(Unsplash).jpg , 원본 `img/originals/visuals/partners-international-management_warm-light-office.jpg`) | 16:9 | 1920×1080 |
| partners/international-management/02_about.jpg | 국제경영원 기관 소개 배너 — 전구를 둘러싼 나무 인형들 (51번, 2026-10-26 사용자 제공, 사용자 제공 2026-10-21 사진 중 임시 배정, 원본 `img/originals/2026-10-21/`, 출처: [확정 필요: 출처·라이선스]) | 21:9 | 2100×900 |
| partners/international-management/03_feature-1~3.jpg | 국제경영원 주요 특징 카드 — 1 태블릿에 펜으로 쓰는 손(17번) · 2 햇살 드는 책상(6번) · 3 액자 갤러리(12번, AI 표시 잘라냄). 사용자 제공 2026-10-21 사진 중 임시 배정, 원본 `img/originals/2026-10-21/`, 출처: [확정 필요: 출처·라이선스] | 4:3 | 1200×900 |
| partners/international-management/04_activity-1~3.jpg | 국제경영원 주요 활동 카드 — 1 금색 트로피(10번, WINNER 명판 잘라냄) · 2 서류에 서명하는 손(9번) · 3 라운지(7번). 사용자 제공 2026-10-21 사진 중 임시 배정, 원본 `img/originals/2026-10-21/`, 출처: [확정 필요: 출처·라이선스] | 4:3 | 1200×900 |
| visuals/benefit-corporate.jpg | 기업멤버 혜택 상단 비주얼 (`heroSrc`) — 정장 차림으로 금색 인장 문서에 서명하는 손 (2026-11-30 교체, 사용자 제공, AI 생성으로 보임 — 왼쪽 아래 폴더의 'BUSINESS AGREEMENT' 글자·문서 글자는 실제 문구 아님. 원본 `img/originals/visuals/benefit-corporate_signing.jpg` 1536×1024 → 1920×1080 확대(약간 흐릴 수 있음), 출처: [확정 필요: 출처·라이선스]) | 1920×1080 |
| visuals/benefit-platform.jpg | 팔라티노 플랫폼 상단 비주얼 — 조명 비친 라운지 (7번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 16:9 | 1920×1080 |
| visuals/members-intro.jpg | 기업멤버 소개 — PALATINO MEMBERS 액자가 걸린 갤러리. 오른쪽 아래 AI 생성 표시는 잘라냄. 액자 속 로고는 시안 — 실제 엠블럼과 다르면 교체 (12번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 16:9 | 1920×1080 |
| visuals/members-news.jpg | 멤버스 소식 상단 비주얼 — 해 뜨는 도시를 향한 넓은 계단 앞의 서류가방 든 뒷모습 (2026-11-30 교체, 사용자 제공, 3D 렌더 이미지로 보임. 원본 `img/originals/visuals/members-news_stairs-skyline.jpg` 8000×4000(2:1) → 16:9로 좌우를 잘라 1920×1080, 출처: [확정 필요: 출처·라이선스]) | 1920×1080 |
| visuals/apply.jpg | 기업 심사 요청(/apply) 상단 비주얼 — 정장 차림으로 서류에 펜을 대는 손, 흰 책상 (2026-11-30 교체, 사용자 제공, 원본 `img/originals/visuals/apply_document-writing.jpg` 6016×4016, 출처: Pexels(받은 파일 이름 `pexels-kampus-8815849.jpg` — 촬영 Kampus Production으로 보임, Pexels 라이선스는 상업적 사용 가능·출처 표기 의무 없음. 원본 페이지 확인은 [확정 필요]) | 1920×1080 |

## 서브 배너 (하위 메뉴별, 페이지 제목 아래 가로 띠)
| 파일 | 페이지 | 권장 크기 |
|---|---|---|
| banners/about-intro.jpg | 팔라티노 소개 | 1920×300 |
| banners/certification-overview.jpg | 인증개요 | 1920×300 |
| banners/certification-organization.jpg | 인증조직 | 1920×300 |
| banners/partners-premium-institute.jpg | 한국프리미엄브랜드진흥원 | 1920×300 |
| banners/partners-topbrand.jpg | 탑브랜드협회 | 1920×300 |

## 팔라티노 소개 (`/about/intro`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| about/02_origin.jpg | 탄생배경 — 검은 배경 왼쪽에 금색 PALATINO MEMBERS 로고·엠블럼, 아래 받침대(윗면만 살짝 보이고 나머지 잘림). 오른쪽 빈 자리에 문구가 올라가므로 오른쪽은 비워 둘 것 (AI 생성, 원본 `img/originals/about/02_origin_emblem-left.png`, 워터마크가 빠지도록 2:1로 자름. 이전 원본 `02_origin_emblem.png`·`02_origin_src.jpg` 보관) | 2:1 | 2100×1050 |
| about/02_origin-mobile.jpg | 탄생배경 — 휴대폰(767px 이하) 전용 세로 이미지. 검은 바탕 금색 PALATINO MEMBERS 엠블럼, 아래 받침대·오른쪽 아래 AI 생성 표시는 잘라냄 (18번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 4:5 | 1080×1350 |
| about/cycle-1.jpg | 신뢰 흐름 — 팔라티노 심사 장면 (서류에 도장 찍는 손) | 4:3 | 1200×900 |
| about/cycle-2.jpg | 신뢰 흐름 — 기업 대표 브랜드 (회색 큐브 사이 노란 큐브 하나) | 4:3 | 1200×900 |
| about/cycle-3.jpg | 신뢰 흐름 — 팔라티노 플랫폼에서 만나는 브랜드(2026-10-19 문구 변경, 사진은 그대로) (별 다섯 개 체크 블록을 집는 손) | 4:3 | 1200×900 |

## 인증개요 (`/certification/overview`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| certification/overview/02_criteria-1.jpg | 심사 기준 — 프리미엄. 메인 `07_criteria-1`(금색 단상)과 다른 사진: 서류에 서명하는 손 (9번 = 기업 심사 요청 절차 배경과 같은 사진, 원본 `img/originals/2026-10-21/`, 출처: [확정 필요: 출처·라이선스]). 2~4는 메인과 같은 사진 | 4:3 | 1200×900 |
| certification/overview/02_criteria-2.jpg | 심사 기준 — 철학 | 4:3 | 1200×900 |
| certification/overview/02_criteria-3.jpg | 심사 기준 — 시장신뢰 | 4:3 | 1200×900 |
| certification/overview/02_criteria-4.jpg | 심사 기준 — 고유성 | 4:3 | 1200×900 |
| certification/overview/03_process-bg.jpg | 심사 절차 섹션 배경 — 태블릿에 펜으로 쓰는 손 (17번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 풀블리드 | 1920×1080 |
| certification/overview/03_process-1~5.jpg | 절차 단계(신청·서류 검토·대표자 인터뷰·전문위원 평가·최종 선정) | 1:1 | 900×900 |

## 인증조직 (`/certification/organization`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| certification/organization/02_role-1~3.jpg | 조직별 역할 카드 상단 이미지 — 1 심사위원회: 중후한 회의실(11번, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) · 2 심사팀 · 3 사무국(파일 없음, 자리만 있음) | 3:2 | 1200×800 |
| certification/organization/principle-1~4.jpg | 운영 원칙(공정성·독립성·전문성·투명성) | 4:3 | 1200×900 |
| certification/organization/04_judge-chair.jpg | (2026-11-30부터 화면에서 뺌 — 사진 자리 없음, 다시 쓸 때 page.js의 photo에 연결) 심사위원장(권태신) 프로필 사진 — 파일 없음, 자리만 (2026-10-26 추가). 본인 사진 확보 후 같은 이름으로 넣기 | 5:6 | 600×720 |
| certification/organization/04_judge-1~4.jpg | 심사위원 소개 프로필 사진. 현재 4장 모두 AI 생성 임시 인물 — 실제 위원 사진(본인 사용 동의 받은 사진)으로 교체 필수. 원본 `img/originals/certification/organization/` | 5:6 | 600×720 |

## 주최·주관
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| partners/premium-institute/02_about.jpg | 진흥원 기관 소개 | 4:3 | 1200×900 |
| partners/premium-institute/03_feature-1~3.jpg | 주요 특징(업종별 자문단·평가 기준 설계·기준 재검토) | 4:3 | 1200×900 |
| partners/premium-institute/04_activity-1~3.jpg | 주요 활동(평가 기준 연구·심사위원단 운영·사후 관리) | 4:3 | 1200×900 |
| partners/topbrand/02_about.jpg | 협회 기관 소개 | 4:3 | 1200×900 |
| partners/topbrand/03_feature-1~3.jpg | 역할(프로젝트 주최·경영 교류·코마케팅) | 4:3 | 1200×900 |
| partners/topbrand/04_activity-1~3.jpg | 주요 활동(프로젝트 운영·교류회·코마케팅 제안) | 4:3 | 1200×900 |

## 멤버스 혜택
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| benefit/corporate/01~05.jpg | 기업멤버 혜택 01~05 — 01 선정: 트로피를 함께 든 손들(2번) · 05 브랜드 스토리: 햇살 드는 책상과 노트북(6번). 새 사진은 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스] | 16:9 | 1920×1080 |
| benefit/club/01~03.jpg | 팔라티노 플랫폼 01 기업멤버 · 02 클럽회원 · 03 팔라티노 클럽이란? (2026-10-19 클럽 혜택 → 팔라티노 플랫폼) | 4:3 | 1200×900 |

## 멤버스 신청 (`/apply`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| apply/03_process-corporate.jpg | 기업 심사 절차 상자 배경 — 서류에 서명하는 손 (9번 = 인증개요 프리미엄과 같은 사진, 원본 `img/originals/2026-10-21/`, 사용자 제공 2026-10-21, 출처: [확정 필요: 출처·라이선스]) | 16:5 | 2400×750 |
| apply/03_process-club.jpg | [현재 미사용 — 2026-10-19 신청 페이지 클럽 탭 삭제] 클럽 가입 절차 상자 배경 — 꺼진 전구들 사이 켜진 전구 하나 (원본 `img/originals/stock/bulbsWarm.jpg`, 출처: [확정 필요: 출처·라이선스]) | 16:5 | 2400×750 |

## 기업멤버 상세 (`/members/[브랜드]`) — 샘플 없음
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| members/{브랜드 주소}/hero.jpg | 브랜드 대표 비주얼 | 16:5 | 1920×600 |
| members/{브랜드 주소}/intro.jpg | 브랜드 소개 | 4:3 | 1200×900 |
| members/{브랜드 주소}/product-1~N.jpg | 대표 제품 | 4:3 | 1200×900 |

`{브랜드 주소}`는 상세 페이지 주소의 마지막 부분입니다. 예: `/members/abc` → `members/abc/hero.jpg`
