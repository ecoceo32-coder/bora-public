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

## 사진 화질 개선 · 출처 (2027-01-01)

`region-*.webp`·`case-cheongna.webp`·`case-bangudae.webp` 등 10~320px 저화질 카드 사진을 고화질로 교체·업스케일했다.

- `case-cheongna.webp` — 오썸피아 공식 `bora-cheongna-thumb`(1280×720, `awesomepia.kr/_next/static/media/`)에서 문구를 뺀 영역만 16:9로 잘라 사용. 청라하늘대교 야경(히어로의 `hero-sky.webp`와 같은 사진이 반복되지 않도록 카드에는 야경을 사용).
- `case-cheongna-gwr.webp` — 기존 청라하늘대교 전망대(기네스북 공식 등재) 저화질 사진(212×165)을 Swin2SR x4로 업스케일 후 3:2 크롭. 사례 갤러리 카드에만 사용.
- `region-incheon.webp` — 위 `bora-cheongna-thumb`에서 문구를 뺀 16:10 크롭. 지역 설치 현장 카드. (히어로 `hero-sky.webp`의 원본은 (주)오썸피아 회사소개서 7페이지의 청라하늘대교 전망대 시연 사진 666×581이며 변경하지 않음)
- `case-bangudae.webp` — Wikimedia Commons `울주 대곡리 반구대 암각화.jpg`(국가유산청 Korea Heritage Service, CC BY-SA 4.0, 원본 4000×2670) 16:9 크롭·리사이즈. https://commons.wikimedia.org/wiki/File:%EC%9A%B8%EC%A3%BC_%EB%8C%80%EA%B3%A1%EB%A6%AC_%EB%B0%98%EA%B5%AC%EB%8C%80_%EC%95%94%EA%B0%81%ED%99%94.jpg
- `region-ulsan.webp` — 오썸피아 공식 `about_page/work-with-us/bangudae.webp`(860×518). 반구대 암각화에 설치된 SKY BORA를 외국 전문가들이 관람하는 실제 사진.
- `region-gyeongbuk.webp` — Wikimedia Commons `Wolsong (04790183).jpg`(IAEA Imagebank, Public domain, 원본 2822×2027) 16:10 크롭·리사이즈. https://commons.wikimedia.org/wiki/File:Wolsong_(04790183).jpg
- `region-daegu`·`region-gangwon`·`region-chungnam`·`region-gyeongnam`·`region-ulleungdo`·`region-jeonbuk` — SKY BORA 실물 설치 사진 원본(126~186px)을 Swin2SR real-world x4(ONNX)로 4배 업스케일 후 WebP q90으로 저장.
- `region-seoul`(370×228)·`region-gyeonggi`/`case-gyeonggi`(331×228)·`region-busan`(265×228)은 이미 표시 크기(265px) 이상이라 그대로 두었다.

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
