# Somatopia — 7-Day Body Journal

GoodNotes에서 사용할 수 있는 디지털 PDF 저널입니다. 매일 몸을 관찰하고
(Body Check), 짧게 움직이고(Today's Practice), 변화를 기록한 뒤
(Today's Reflection) 철학적인 질문(One Philosophy)으로 하루를 마무리하는
7일 구성입니다.

## 폴더 구조

```
journal/
├── index.html               # 미리보기 페이지 (브라우저에서 열기)
├── css/
│   └── style.css             # 화면/인쇄 스타일 (A4·A5 전환 포함)
├── js/
│   ├── data.js                # 콘텐츠 데이터 — 여기만 수정하면 됩니다
│   ├── main.js                 # Day 페이지 자동 생성 + QR 렌더링 로직
│   └── qrcode-generator.js     # QR 생성 오픈소스 라이브러리 (MIT License,
│                                # kazuhikoarase/qrcode-generator, 무료)
└── README.md
```

## 브라우저에서 미리보기

빌드 과정이 없습니다. 정적 파일이라 바로 열면 됩니다.

```bash
cd journal
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

(더블클릭으로 `index.html`을 직접 열어도 동작합니다.)

화면 상단 툴바에서 표지 / 사용법 / Day 1~7 / 마무리로 바로 이동할 수 있고,
"인쇄 / PDF로 저장" 버튼을 누르면 브라우저 인쇄 대화상자가 열립니다.

## PDF로 저장해 GoodNotes에 넣기

1. `index.html`을 브라우저(Chrome 권장)에서 엽니다.
2. 상단 툴바의 **"인쇄 / PDF로 저장"** 버튼을 클릭합니다 (또는 `Cmd/Ctrl + P`).
3. 인쇄 대상(프린터)을 **"PDF로 저장"**으로 선택합니다.
4. 용지 크기가 **A4**로 설정되어 있는지 확인 후 저장합니다.
5. 생성된 PDF를 GoodNotes 앱에서 **가져오기 → 새 문서로 열기**로 불러오면,
   펜 도구로 바로 필기할 수 있습니다.

각 날짜 페이지는 서로 독립적으로 구성되어 있어, 필요한 날짜만 골라
개별적으로 출력해도 레이아웃이 깨지지 않습니다.

## 콘텐츠 수정하기 (`js/data.js`)

이 파일 하나만 수정하면 저널의 모든 텍스트가 바뀝니다. HTML/CSS는
건드릴 필요가 없습니다.

- `JOURNAL_DATA.days[n].reflection.prompts` — 오늘의 질문
- `JOURNAL_DATA.days[n].practice.videoTitle` — 영상 제목
- `JOURNAL_DATA.days[n].practice.qrUrl` — 영상/랜딩 페이지 URL
  (이 값을 바꾸면 QR 코드가 새 URL로 자동 재생성됩니다)
- `JOURNAL_DATA.defaultBodyAreas` — Body Check에 공통으로 쓰이는 신체 부위 목록
- `JOURNAL_DATA.meta.showDates` / `startDate` — 각 Day 페이지에 실제 날짜
  (예: "2026년 7월 18일 · 토요일")를 표시하고 싶다면 `true`로 바꾸고
  시작일을 입력하세요.
- `JOURNAL_DATA.days` 배열에 항목을 추가/삭제하면 페이지 수도 함께
  늘어나거나 줄어듭니다 (예: 7일 → 14일 저널로 확장 가능).

파일 안의 각 항목 위에 `// EDIT ME` 주석으로 어디를 바꿔야 하는지
표시해 두었습니다.

## 페이지 크기 A4 ↔ A5 전환

기본값은 **A4 세로형**입니다(필기 공간이 넓어 태블릿/인쇄에 유리).
A5로 바꾸려면 `css/style.css`에서 아래 두 곳을 함께 수정하세요.

1. `:root` 블록의 `--page-width` / `--page-height`
2. 맨 아래 `@media print` 안의 `@page { size: ... }`

두 값이 서로 다르면 화면 미리보기와 실제 인쇄 결과가 어긋나니
반드시 함께 바꿔주세요.

## 디자인 & 코드 방향

- 순수 HTML/CSS/JavaScript. 빌드 도구, 프레임워크, 유료 라이브러리 없음.
- QR 코드는 오픈소스 MIT 라이브러리(`qrcode-generator`)를 이용해
  URL로부터 브라우저에서 직접(클라이언트 사이드) 생성됩니다 — 외부
  API 호출이나 유료 서비스에 의존하지 않습니다.
- 색상/폰트는 Somatopia 웹사이트(`../style.css`)의 팔레트를 그대로
  사용했습니다 (forest-green, warm-white, soft-beige 등).
- `@media print` 규칙과 `page-break-after: always`로 인쇄 시 페이지마다
  강제 페이지 나누기가 적용됩니다.
