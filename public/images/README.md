# 이미지 교체 안내

사이트의 모든 이미지는 이 폴더의 **정해진 파일 이름**으로 연결되어 있습니다.
같은 이름의 파일로 덮어쓰기만 하면 코드 수정 없이 바로 바뀝니다. (개발 서버에서는 새로고침)

- 지금 들어 있는 이미지는 모두 **SAMPLE** 표시가 있는 임시 이미지입니다.
- 파일을 지우면 그 자리에 회색 박스와 `[이미지] 용도 · 비율` 라벨이 보입니다.
- 형식은 `.jpg`. 권장 크기보다 크면 용량만 늘어나니 가로 기준으로 맞춰 주세요.
- `.png`로 저장해도 화면에는 나옵니다(같은 이름 `.jpg`가 없을 때 `.png`를 불러옴). 다만 용량이 크므로 `npm run images:png`를 실행해 웹용 `.jpg`로 바꿔 주세요. 원본은 `img/originals/`로 옮겨집니다. 같은 이름의 `.jpg`와 `.png`가 함께 있으면 `.jpg`가 보입니다.
- 영상: 메인 히어로는 같은 이름의 `.mp4`(`main/01_hero.mp4`)를 넣으면 영상이 우선 재생되고, 없으면 `.jpg`가 보입니다.
- 샘플을 다시 만들려면: `python3 scripts/sample-images.py` (이미 있는 파일은 건드리지 않음)

## 메인 (`/`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| main/01_hero.jpg (+ .mp4) | 히어로 메인 비주얼 (원본 `img/main_hero.png` 3168×1344에서 비율 유지 최적화, 화면에 맞춰 잘림. `.png`는 불러오지 않으니 `.jpg`로 넣을 것) | 16:9 이상 | 2560×1086 |
| main/03_brand-band.jpg | 팔라티노 멤버스란? 배경 — 어두운 갤러리의 업종별 오브제 (AI 생성(Gemini), 원본 `img/originals/main/03_brand-band_gallery.png`, 워터마크 피해 위쪽 기준 크롭) | 16:9 | 1920×1080 |
| main/04_member-1.jpg ~ 04_member-8.jpg | 기업회원 캐러셀 — 업종 이미지 (1~8 모두 AI 생성 업종 분위기 이미지(Gemini), 회원사 실제 이미지로 교체 예정. 원본 `img/originals/main/members/`. 높이는 화면 높이의 36%로 맞춰 잘림) | 1:1 | 840×840 |
| main/05_benefit-corporate.jpg | 멤버스 혜택 — 좌우 분할 쇼케이스 배경(기업멤버 쪽 선택 시 전체 배경, 기본). 가로로 넓게 잘리므로 피사체 가운데·16:9 권장 (원본 `img/benefit_corporate.jpg` 중앙 크롭, 출처: [확정 필요: 출처·라이선스]) | 4:3 | 1600×1200 |
| main/05_benefit-club.jpg | 멤버스 혜택 — 좌우 분할 쇼케이스 배경(클럽 쪽 선택 시 전체 배경). 피사체 가운데·16:9 권장 (원본 `img/benefit_club.jpg` 중앙 크롭, 출처: [확정 필요: 출처·라이선스]) | 4:3 | 1600×1200 |
| main/07_criteria-1.jpg ~ 07_criteria-4.jpg | 인증 기준 4칸 이미지 (1 품질: 태블릿 데이터 · 2 경영 철학: 빈 집무실 · 3 시장 신뢰: 쇼룸의 사람들 · 4 지속가능성: 들판의 나무). AI 생성(Gemini) 임시안, 추후 수정 예정. 원본 `img/originals/main/` | 4:3 | 1200×900 |
| main/08_principle-1.jpg ~ 08_principle-3.jpg | 철학 — 겹쳐 쌓이는 원칙 카드 이미지 (1 심사를 통과해야만 · 2 가입이 아니라 지위 · 3 매년 다시 인증). 파일 없음, 자리만 있음 | 5:3 | 1500×900 |

메인의 신청 카드는 서브페이지 이미지를 함께 씁니다
(`visuals/apply`, `visuals/benefit-corporate`).
| certification/overview/04_cycle-bg.jpg | 인증 주기와 자격 — 배너 배경 (파일 없음, 자리만 있음) | 9:4 | 1440×640 |
2026-10-12 레이아웃 변경으로 서브페이지의 와이드 이미지(`banners/*`, `*/02_about`, `about/02_origin`, `benefit/*`)는 21:9로 잘려 보이며,
`certification/overview/03_process-1~5`는 현재 쓰이지 않습니다.

## 서브페이지 상단 비주얼 (메뉴 그룹별)
| 파일 | 메뉴 | 권장 크기 |
|---|---|---|
| visuals/about-intro.jpg | 팔라티노 소개 | 1920×720 |
| visuals/certification-overview.jpg | 인증안내 | 1920×720 |
| visuals/certification-organization.jpg | 인증조직 페이지 전용 인트로 (`SubIntro image` 속성, 원본 `img/certification_organization.jpg` 중앙 크롭, 출처: [확정 필요: 출처·라이선스]) | 1920×1080 |
| visuals/partners-premium-institute.jpg | 주최·주관 | 1920×720 |
| visuals/benefit-corporate.jpg | 멤버스 혜택 | 1920×720 |
| visuals/members-intro.jpg | 기업멤버 소개 | 1920×720 |
| visuals/members-news.jpg | 멤버스 소식 | 1920×720 |
| visuals/apply.jpg | 멤버스 신청 | 1920×720 |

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
| about/02_origin.jpg | 탄생배경 | 4:3 | 1200×900 |
| about/cycle-1.jpg | 신뢰 흐름 — 팔라티노 심사 장면 | 4:3 | 1200×900 |
| about/cycle-2.jpg | 신뢰 흐름 — 기업 대표 브랜드 | 4:3 | 1200×900 |
| about/cycle-3.jpg | 신뢰 흐름 — 소비자 브랜드 경험 | 4:3 | 1200×900 |

## 인증개요 (`/certification/overview`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| certification/overview/02_criteria-1.jpg | 인증 기준 — 품질 평가 | 4:3 | 1200×900 |
| certification/overview/02_criteria-2.jpg | 인증 기준 — 경영 철학 | 4:3 | 1200×900 |
| certification/overview/02_criteria-3.jpg | 인증 기준 — 시장 신뢰 | 4:3 | 1200×900 |
| certification/overview/02_criteria-4.jpg | 인증 기준 — 지속가능성 | 4:3 | 1200×900 |
| certification/overview/03_process-bg.jpg | 인증절차 섹션 배경 | 풀블리드 | 1920×1080 |
| certification/overview/03_process-1~5.jpg | 절차 단계(신청·서류 검토·대표자 인터뷰·전문위원 평가·최종 선정) | 1:1 | 900×900 |

## 인증조직 (`/certification/organization`)
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| certification/organization/02_role-1~3.jpg | 조직별 역할 카드 상단 이미지(인증위원회·심사팀·사무국) (파일 없음, 자리만 있음) | 3:2 | 1200×800 |
| certification/organization/principle-1~4.jpg | 운영 원칙(공정성·독립성·전문성·투명성) | 4:3 | 1200×900 |
| certification/organization/04_judge-1~4.jpg | 심사위원 소개 프로필 사진 (실제 위원 확정 후, 본인 사용 동의 받은 사진만. 파일 없음, 자리만 있음) | 5:6 | 600×720 |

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
| benefit/corporate/01~05.jpg | 기업멤버 혜택 01~05 | 4:3 | 1200×900 |
| benefit/club/01~03.jpg | 클럽 혜택 01~03 | 4:3 | 1200×900 |

## 기업멤버 상세 (`/members/[브랜드]`) — 샘플 없음
| 파일 | 용도 | 비율 | 권장 크기 |
|---|---|---|---|
| members/{브랜드 주소}/hero.jpg | 브랜드 대표 비주얼 | 16:5 | 1920×600 |
| members/{브랜드 주소}/intro.jpg | 브랜드 소개 | 4:3 | 1200×900 |
| members/{브랜드 주소}/product-1~N.jpg | 대표 제품 | 4:3 | 1200×900 |

`{브랜드 주소}`는 상세 페이지 주소의 마지막 부분입니다. 예: `/members/abc` → `members/abc/hero.jpg`
