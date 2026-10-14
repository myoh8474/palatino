# 이미지 스튜디오 설정

이미지 스튜디오는 `/image-studio`에서 운영자가 Nano Banana 이미지 생성에 사용하는 비공개 도구입니다. 사이트 메뉴에는 노출하지 않으며, 생성 API는 운영자 비밀번호를 확인합니다.

## 환경 변수

Google AI Studio에서 Gemini API 키를 만든 뒤 프로젝트 루트의 `.env.local`에 다음 값을 설정합니다. 비밀번호는 충분히 길고 추측하기 어려운 값으로 직접 생성하세요.

```env
GEMINI_API_KEY=Google_AI_Studio_API_key
IMAGE_STUDIO_PASSWORD=your-long-private-password
```

`.env.local`은 Git에서 제외됩니다. API 키를 브라우저 코드, 소스 저장소, 채팅에 넣지 마세요. 값을 추가하거나 변경한 뒤 개발 서버를 재시작합니다.

API 키는 [Google AI Studio API keys](https://aistudio.google.com/api-keys)에서 관리합니다. 모델 사용 가능 여부와 무료 한도·요금은 Google 계정과 현재 API 요금 정책에 따릅니다. 이미지 생성 요청은 Google Gemini API로 전송되며, 사용량에 따라 비용이 청구될 수 있습니다.

## 사용법과 범위

1. `/image-studio`에 접속해 `IMAGE_STUDIO_PASSWORD` 값을 입력합니다.
2. 이미지 설명을 입력하고 생성한 뒤 미리보기에서 확인하거나 다운로드합니다.
3. 생성 이미지는 서버나 저장소에 자동 보관하지 않습니다. 필요한 파일은 직접 내려받아 `public/images/`에 넣습니다.

현재는 텍스트 프롬프트로 이미지 1장을 생성하는 기능만 제공합니다. 영상 생성은 지원하지 않습니다. 접근 제어는 단일 운영자용 공유 비밀번호 방식이며, 일반 사용자 인증이나 다중 운영자 권한 관리는 포함하지 않습니다.
