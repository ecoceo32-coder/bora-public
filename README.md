# BORA 공공조달 도입 안내 (bora-public)

조달청 혁신제품·중기부 시범구매제품 BORA 2종(SKY BORA, PLAY BORA)의 공공기관 도입 안내 사이트.
GitHub Pages로 배포된다: https://bora.ai.kr/

## 구조
- `index.html` — 단일 페이지(도입 혜택·제품 비교·제품 상세·공공조달 절차·운영·사례·FAQ·상담 폼)
- `thanks.html` — 상담 접수 완료 및 자료 내려받기
- `docs/*.html` — 규격 요약 / 절차 안내 / 제안 요약(브라우저에서 PDF 저장용)
- `assets/css/style.css` — 디자인 시스템 (화이트·보라 #5B35F5 라디얼 글로우·Pretendard·필 버튼·번호 그리드)
- `assets/js/intake.js` — 홈페이지 공용 Google Apps Script 접수 헬퍼
- `assets/img/photos/*.webp` — 실제 설치·제품 사진(히어로 3장, 설치 사례, 지역 설치 현장, 제품 실물, 모드 화면, 설비 지도, 파트너 로고, Grid Map AI 개념도). 모두 제조사 제공 실제 사진·자료에서 추출·최적화
- `assets/img/patents/*.webp` — 특허증 스캔본 15장 + PCT 국제특허 (회사소개·특허 섹션)
- `assets/img/certs/*.webp` — 공식 인증 9종·표창 3점 스캔본
- `assets/img/awesomepia-logo.svg` · `favicon.ico` · `apple-touch-icon.png` — 제조사 오썸피아 공식 로고·파비콘(awesomepia.kr/kr에서 받은 파일)
- `assets/js/i18n.js` + `assets/i18n/{en,ja,zh,vi,id}.json` — 한국어 원문은 HTML, 나머지 5개 언어는 사전으로 전환 (`?lang=`, localStorage 기억)
- `assets/js/main.js` — 폼 전송·모달·등장 애니메이션
- `robots.txt` / `sitemap.xml` / `llms.txt` — 검색·AI 크롤러 대응

## 상담 폼
- 공용 웹앱: GCP `homepage-intake` (site 값 `BORA 공공조달`, form 값 `도입·수의계약 상담`)
- 접수는 통합 시트 `홈페이지_통합_접수_DB`에 적립되고, 관리자·신청자에게 한글 확인 메일이 발송된다.

## 다국어
- 문구를 고치면 `data-i18n` 키에 해당하는 문장을 `assets/i18n/*.json` 5개 언어에서 함께 고친다.
- 새 문구는 HTML에 `data-i18n="kNNN"`(문장), `data-i18n-alt`(이미지 대체텍스트), `data-i18n-ph`(입력 안내), `data-i18n-aria`(접근성 이름)로 표시하고 각 사전에 같은 키를 넣는다.
- 사전에 키가 없으면 한국어 원문이 그대로 나온다.

## 수정 시
- 금액·사양은 제조사 공식 카탈로그 기준. 변경 시 `index.html`·`docs/*`·`llms.txt`를 함께 고친다.
- 회사소개·특허 섹션(`#company`)의 특허 번호·명칭·등록일은 (주)오썸피아 회사소개서(2026.10) 특허증 스캔본 기준.
- 공개 페이지에는 전화번호·카카오톡 문의를 넣지 않는다(이메일·폼만). 공개 이메일은 `info@bora.ai.kr`(Forward Email 포워딩 → ecoceo32@gmail.com).

커스텀 도메인: `bora.ai.kr` (저장소 루트 `CNAME`, 가비아 DNS — A `@` 4개 + `www` CNAME → `ecoceo32-coder.github.io.`)
