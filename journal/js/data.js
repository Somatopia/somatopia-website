/* =========================================================================
   Somatopia — 7-Day Body Journal — CONTENT DATA
   =========================================================================
   이 파일 하나만 수정하면 저널의 모든 텍스트, 영상 제목, QR 링크가 바뀝니다.
   HTML/CSS/QR 생성 로직은 건드릴 필요가 없습니다.

   수정 방법 요약
   ----------------------------------------------------------------------
   1) 아래 JOURNAL_DATA.days 배열 안에 Day 1~7 객체가 있습니다.
   2) practice.qrUrl 에 실제 영상/링크 주소를 넣으면 QR 코드가 자동 생성됩니다.
   3) reflection.prompts 배열의 문자열을 바꾸면 오늘의 질문이 바뀝니다.
   4) 날짜(요일)를 페이지에 표시하고 싶지 않다면 JOURNAL_DATA.meta.showDates
      를 false로 두세요. true로 바꾸면 startDate부터 순서대로 날짜가 표기됩니다.
   5) 배열에 day 객체를 추가/삭제하면 페이지 수도 함께 늘고 줄어듭니다
      (예: 7일 → 14일 저널로 확장 가능).
   ========================================================================= */

window.JOURNAL_DATA = {

  // ---------------------------------------------------------------------
  // 저널 전체 메타 정보 (표지 / 하단 브랜드 표기에 사용)
  // ---------------------------------------------------------------------
  meta: {
    brand: "Somatopia",
    brandTagline: "Return to Your Body",
    title: "7-Day Body Journal",
    titleKo: "몸으로 돌아오는 7일",
    subtitle: "매일 몸을 관찰하고, 짧게 움직이고, 변화를 기록합니다.",
    // showDates: true 로 바꾸고 startDate를 채우면 각 Day 페이지에
    // "2026년 7월 18일 · 토요일" 형식의 실제 날짜가 함께 표시됩니다.
    showDates: false,
    startDate: "2026-07-18", // YYYY-MM-DD, showDates가 true일 때만 사용
  },

  // ---------------------------------------------------------------------
  // Body Check에서 매일 공통으로 점검할 신체 부위 목록.
  // 특정 요일만 다르게 하고 싶다면, 해당 day 객체 안에
  // bodyCheck.areas 를 추가해 덮어쓸 수 있습니다.
  // ---------------------------------------------------------------------
  defaultBodyAreas: [
    "머리 · 목",
    "어깨 · 팔",
    "가슴 · 호흡",
    "배 · 코어",
    "허리 · 골반",
    "다리 · 발",
  ],

  // ---------------------------------------------------------------------
  // 하루하루의 콘텐츠. 순서대로 Day 1 ~ Day 7 페이지가 생성됩니다.
  // ---------------------------------------------------------------------
  days: [
    {
      day: 1,
      themeKo: "도착",
      themeEn: "Arrival",
      bodyCheck: {
        prompt: "오늘, 몸에게 처음으로 인사를 건네보세요.",
        noteLabel: "오늘 몸에서 가장 먼저 느껴진 감각은",
      },
      practice: {
        title: "1분 바디 스캔",
        duration: "1–3분",
        description:
          "눈을 감고, 발끝에서 정수리까지 천천히 주의를 옮겨보세요. 무언가를 바꾸려 하지 말고, 그저 알아차리기만 하세요.",
        // EDIT ME — 실제 영상 제목으로 바꿔주세요.
        videoTitle: "Somatopia Practice · Day 1. Body Scan",
        // EDIT ME — 실제 영상/랜딩 페이지 URL로 바꾸면 QR이 자동 갱신됩니다.
        qrUrl: "https://www.somatopia.com/practice/day-1",
      },
      reflection: {
        prompts: [
          "오늘 몸에서 가장 먼저 느껴진 감각은 무엇인가요?",
          "그 감각은 나에게 무엇을 말해주고 있나요?",
        ],
      },
      philosophy: {
        quote: "회복은 몸에 다시 도착하는 것에서 시작된다.",
        question: "오늘 나는 얼마나 내 몸 안에 머물러 있었는가?",
      },
    },

    {
      day: 2,
      themeKo: "호흡",
      themeEn: "Breath",
      bodyCheck: {
        prompt: "숨이 지금, 어디까지 들어오고 있는지 느껴보세요.",
        noteLabel: "오늘 숨이 가장 얕았던 순간은",
      },
      practice: {
        title: "3분 느린 호흡",
        duration: "3분",
        description:
          "코로 4초간 들이쉬고, 6초간 내쉬세요. 숨이 몸을 통과하는 길을 조용히 따라가 보세요.",
        videoTitle: "Somatopia Practice · Day 2. Slow Breath",
        qrUrl: "https://www.somatopia.com/practice/day-2",
      },
      reflection: {
        prompts: [
          "오늘 숨이 얕아졌던 순간은 언제였나요?",
          "그 순간, 몸은 무엇을 하고 있었나요?",
        ],
      },
      philosophy: {
        quote: "숨은 몸과 마음 사이에 놓인 가장 오래된 다리다.",
        question: "나는 오늘 몇 번이나 숨을 참고 있었을까?",
      },
    },

    {
      day: 3,
      themeKo: "이완",
      themeEn: "Release",
      bodyCheck: {
        prompt: "오늘 몸이 붙잡고 있는 긴장을 조용히 찾아보세요.",
        noteLabel: "오늘 가장 긴장했던 부위는",
      },
      practice: {
        title: "어깨와 턱 이완하기",
        duration: "2–3분",
        description:
          "어깨를 귀 쪽으로 올렸다가 천천히 내려놓으세요. 턱의 힘을 풀고, 혀를 입천장에서 떼어보세요.",
        videoTitle: "Somatopia Practice · Day 3. Shoulder & Jaw Release",
        qrUrl: "https://www.somatopia.com/practice/day-3",
      },
      reflection: {
        prompts: [
          "오늘 가장 긴장했던 부위는 어디였나요?",
          "그 긴장은 어떤 상황과 함께 찾아왔나요?",
        ],
      },
      philosophy: {
        quote: "힘을 빼는 것도 하나의 능력이다.",
        question: "나는 지금, 무엇을 놓아도 괜찮은가?",
      },
    },

    {
      day: 4,
      themeKo: "리듬",
      themeEn: "Rhythm",
      bodyCheck: {
        prompt: "오늘 나의 몸은 어떤 속도로 움직이고 있었나요.",
        noteLabel: "오늘 나의 리듬이 가장 편안했던 순간은",
      },
      practice: {
        title: "나만의 걷기 리듬",
        duration: "5분",
        description:
          "평소보다 조금 느리게 걸어보세요. 발이 땅에 닿는 리듬에 귀 기울여 보세요.",
        videoTitle: "Somatopia Practice · Day 4. Walking Rhythm",
        qrUrl: "https://www.somatopia.com/practice/day-4",
      },
      reflection: {
        prompts: [
          "오늘 나는 누구의 속도에 맞춰 움직였나요?",
          "나의 리듬은 원래 어떤 속도인가요?",
        ],
      },
      philosophy: {
        quote: "삶은 속도가 아니라 리듬으로 지속된다.",
        question: "오늘 나는 내 리듬대로 살았는가, 타인의 리듬을 따랐는가?",
      },
    },

    {
      day: 5,
      themeKo: "감각",
      themeEn: "Sensation",
      bodyCheck: {
        prompt: "오늘, 평소라면 지나쳤을 감각을 하나 붙잡아보세요.",
        noteLabel: "오늘 새롭게 알아차린 감각은",
      },
      practice: {
        title: "손끝으로 감각 깨우기",
        duration: "2분",
        description:
          "손끝으로 팔, 어깨, 목을 가볍게 쓸어내려보세요. 온도와 질감의 미세한 차이를 느껴보세요.",
        videoTitle: "Somatopia Practice · Day 5. Sensory Touch",
        qrUrl: "https://www.somatopia.com/practice/day-5",
      },
      reflection: {
        prompts: [
          "오늘 알아차린 가장 미세한 몸의 신호는 무엇인가요?",
          "평소라면 무시했을 신호는 무엇이었나요?",
        ],
      },
      philosophy: {
        quote: "몸은 언제나 먼저 말을 건넨다. 우리가 늦게 들을 뿐이다.",
        question: "나는 몸의 신호를 얼마나 빨리 알아차리는가?",
      },
    },

    {
      day: 6,
      themeKo: "휴식",
      themeEn: "Rest",
      bodyCheck: {
        prompt: "오늘 몸에게 멈춤을 허락한 순간이 있었는지 떠올려보세요.",
        noteLabel: "오늘 가장 쉬고 싶었던 순간은",
      },
      practice: {
        title: "3분 아무것도 하지 않기",
        duration: "3분",
        description:
          "타이머를 맞추고, 아무것도 하지 않은 채 그저 앉아 있어 보세요. 불편해도 괜찮습니다.",
        videoTitle: "Somatopia Practice · Day 6. Do Nothing",
        qrUrl: "https://www.somatopia.com/practice/day-6",
      },
      reflection: {
        prompts: [
          "오늘 '멈춤'이 나에게 허락되었던 순간은 언제였나요?",
          "멈추는 것이 왜 어려웠나요, 혹은 왜 편안했나요?",
        ],
      },
      philosophy: {
        quote: "멈춤은 게으름이 아니라 회복의 언어다.",
        question: "나는 나 자신에게 쉼을 허락하고 있는가?",
      },
    },

    {
      day: 7,
      themeKo: "통합",
      themeEn: "Integration",
      bodyCheck: {
        prompt: "지난 6일과 오늘의 몸을 나란히 놓고 바라보세요.",
        noteLabel: "일주일 전과 가장 달라진 감각은",
      },
      practice: {
        title: "일주일 돌아보기 움직임",
        duration: "3–5분",
        description:
          "지난 6일의 실천 중 가장 좋았던 동작 하나를 다시, 천천히 해보세요.",
        videoTitle: "Somatopia Practice · Day 7. Integration Flow",
        qrUrl: "https://www.somatopia.com/practice/day-7",
      },
      reflection: {
        prompts: [
          "이번 일주일 동안 몸에 대해 새롭게 알게 된 것은 무엇인가요?",
          "다음 한 주, 몸과 어떻게 함께하고 싶나요?",
        ],
      },
      philosophy: {
        quote: "몸으로 돌아오는 것은, 곧 삶으로 돌아오는 것이다.",
        question: "나는 오늘부터, 몸과 어떤 관계를 시작하고 싶은가?",
      },
    },
  ],
};
