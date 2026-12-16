# BORA 공공조달 도입 안내 (bora-public)

조달청 혁신제품·중기부 시범구매제품 BORA 2종(XR BORA, 플레이 보라)의 공공기관 도입 안내 사이트.
GitHub Pages로 배포된다: https://ecoceo32-coder.github.io/bible-galaga/bora/

## 구조
- `index.html` — 단일 페이지(도입 혜택·제품 비교·제품 상세·공공조달 절차·운영·사례·FAQ·상담 폼)
- `thanks.html` — 상담 접수 완료 및 자료 내려받기
- `docs/*.html` — 규격 요약 / 절차 안내 / 제안 요약(브라우저에서 PDF 저장용)
- `assets/css/style.css` — 디자인 시스템 (화이트·보라 #5B35F5 라디얼 글로우·Pretendard·필 버튼·번호 그리드)
- `assets/js/intake.js` — 홈페이지 공용 Google Apps Script 접수 헬퍼
- `assets/js/main.js` — 폼 전송·모달·등장 애니메이션
- `robots.txt` / `sitemap.xml` / `llms.txt` — 검색·AI 크롤러 대응

## 상담 폼
- 공용 웹앱: GCP `homepage-intake` (site 값 `BORA 공공조달`, form 값 `도입·수의계약 상담`)
- 접수는 통합 시트 `홈페이지_통합_접수_DB`에 적립되고, 관리자·신청자에게 한글 확인 메일이 발송된다.

## 수정 시
- 금액·사양은 제조사 공식 카탈로그 기준. 변경 시 `index.html`·`docs/*`·`llms.txt`를 함께 고친다.
- 공개 페이지에는 전화번호·카카오톡 문의를 넣지 않는다(이메일·폼만).
