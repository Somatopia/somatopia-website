/* =========================================================================
   Somatopia — 7-Day Body Journal — PAGE BUILDER
   =========================================================================
   이 파일은 js/data.js의 내용을 읽어 Day 1~7 페이지를 자동으로 생성하고,
   각 페이지의 QR 코드를 렌더링합니다.

   보통은 이 파일을 수정할 필요가 없습니다. 텍스트/링크 수정은 data.js에서,
   레이아웃/색상 수정은 css/style.css에서 해주세요.

   로드 순서 (index.html 참고): qrcode-generator.js → data.js → main.js
   ========================================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    renderDayPages();
    renderQrCodes();
    wrapPagesForScaling();
    applyResponsiveScale();
    bindToolbar();
  });

  window.addEventListener("resize", debounce(applyResponsiveScale, 150));
  window.addEventListener("load", applyResponsiveScale);

  /* ----------------------------------------------------------------------
     Day 페이지 생성
     ---------------------------------------------------------------------- */
  function renderDayPages() {
    const mount = document.getElementById("journal-pages");
    if (!mount || !window.JOURNAL_DATA) return;

    const html = JOURNAL_DATA.days.map(buildDayPageHtml).join("");
    mount.insertAdjacentHTML("beforeend", html);
  }

  function buildDayPageHtml(day) {
    const areas = day.bodyCheck.areas || JOURNAL_DATA.defaultBodyAreas;
    const dateStr = buildDateLabel(day.day);

    return `
      <section class="page day-page" id="day-${day.day}">
        <div class="page-inner">

          <header class="day-header">
            <span class="day-number-bg">${String(day.day).padStart(2, "0")}</span>
            <div class="day-label">
              <p class="day-eyebrow">Day ${day.day} &middot; Somatopia Journal</p>
              <h2>${escapeHtml(day.themeKo)}<span class="theme-en">${escapeHtml(day.themeEn)}</span></h2>
            </div>
            ${dateStr ? `<span class="day-date">${dateStr}</span>` : ""}
          </header>

          <section class="section-block">
            <p class="section-title"><span class="section-index">01</span> Body Check</p>
            <p class="bodycheck-prompt">${escapeHtml(day.bodyCheck.prompt)}</p>

            <div class="bodycheck-areas">
              ${areas.map((a) => `
                <div class="bodycheck-area"><span class="checkbox"></span>${escapeHtml(a)}</div>
              `).join("")}
            </div>

            <div class="bodycheck-scales">
              ${buildScaleRow("에너지", "낮음", "높음")}
              ${buildScaleRow("긴장도", "이완", "긴장")}
            </div>

            <div class="bodycheck-note">
              <span>${escapeHtml(day.bodyCheck.noteLabel)}</span>
              <span class="fill-line"></span>
            </div>
          </section>

          <section class="section-block">
            <p class="section-title"><span class="section-index">02</span> Today's Practice</p>
            <div class="practice-body">
              <div>
                <div class="practice-title-row">
                  <h3>${escapeHtml(day.practice.title)}</h3>
                  <span class="practice-duration">${escapeHtml(day.practice.duration)}</span>
                </div>
                <p class="practice-desc">${escapeHtml(day.practice.description)}</p>
                <p class="practice-video-title">${escapeHtml(day.practice.videoTitle)}</p>
              </div>
              <div class="qr-box">
                <div class="qr-slot" data-qr-url="${escapeHtml(day.practice.qrUrl)}"></div>
                <span class="qr-caption">스캔하고<br />함께 움직이기</span>
              </div>
            </div>
          </section>

          <section class="section-block">
            <p class="section-title"><span class="section-index">03</span> Today's Reflection</p>
            ${day.reflection.prompts.map((q) => `
              <div class="reflection-prompt">
                <p>${escapeHtml(q)}</p>
                <div class="write-lines">
                  <div class="write-line"></div>
                  <div class="write-line"></div>
                </div>
              </div>
            `).join("")}
          </section>

          <section class="philosophy-block">
            <p class="section-title"><span class="section-index">04</span> One Philosophy</p>
            <p class="philosophy-quote">&ldquo;${escapeHtml(day.philosophy.quote)}&rdquo;</p>
            <p class="philosophy-question">${escapeHtml(day.philosophy.question)}</p>
            <div class="write-line"></div>
          </section>

          <div class="page-footer">
            <span>${escapeHtml(JOURNAL_DATA.meta.brand)} &mdash; ${escapeHtml(JOURNAL_DATA.meta.brandTagline)}</span>
            <span>Day ${day.day} / ${JOURNAL_DATA.days.length}</span>
          </div>

        </div>
      </section>
    `;
  }

  function buildScaleRow(label, lowLabel, highLabel) {
    const dots = [1, 2, 3, 4, 5].map(() => `<span class="scale-dot"></span>`).join("");
    return `
      <div class="scale-row">
        <span class="scale-label">${escapeHtml(label)}</span>
        <span class="scale-low">${escapeHtml(lowLabel)}</span>
        <div class="scale-dots">${dots}</div>
        <span class="scale-high">${escapeHtml(highLabel)}</span>
      </div>
    `;
  }

  function buildDateLabel(dayNumber) {
    const meta = JOURNAL_DATA.meta;
    if (!meta.showDates || !meta.startDate) return "";

    const start = new Date(meta.startDate + "T00:00:00");
    if (isNaN(start.getTime())) return "";

    const target = new Date(start);
    target.setDate(target.getDate() + (dayNumber - 1));

    try {
      return new Intl.DateTimeFormat("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      }).format(target);
    } catch (e) {
      return "";
    }
  }

  /* ----------------------------------------------------------------------
     QR 코드 렌더링 (js/qrcode-generator.js 의 window.qrcode 사용)
     ---------------------------------------------------------------------- */
  function renderQrCodes() {
    if (typeof window.qrcode !== "function") return;

    document.querySelectorAll(".qr-slot[data-qr-url]").forEach((slot) => {
      const url = slot.getAttribute("data-qr-url");
      if (!url) return;

      // typeNumber 0 = 자동으로 데이터 길이에 맞는 QR 버전 선택
      // errorCorrectionLevel 'M' = 스캔 안정성과 밀도의 균형
      const qr = window.qrcode(0, "M");
      qr.addData(url);
      qr.make();

      slot.innerHTML = qr.createSvgTag({
        cellSize: 4,
        margin: 2,
        scalable: true,
      });
    });
  }

  /* ----------------------------------------------------------------------
     화면 미리보기 축소 (인쇄 결과물에는 영향 없음 — @media print에서 해제됨)
     ---------------------------------------------------------------------- */
  function wrapPagesForScaling() {
    document.querySelectorAll(".page").forEach((page) => {
      const wrap = document.createElement("div");
      wrap.className = "page-scale-wrap";
      page.parentNode.insertBefore(wrap, page);
      wrap.appendChild(page);
    });
  }

  function applyResponsiveScale() {
    const pages = document.querySelectorAll(".page");
    if (!pages.length) return;

    const reference = pages[0];
    reference.style.transform = "none";
    const naturalWidth = reference.offsetWidth;
    const naturalHeight = reference.offsetHeight;
    if (!naturalWidth || !naturalHeight) return;

    const availableWidth = window.innerWidth - 32; // 좌우 여백 16px씩
    const scale = Math.min(1, availableWidth / naturalWidth);

    document.querySelectorAll(".page-scale-wrap").forEach((wrap) => {
      const page = wrap.querySelector(".page");
      page.style.transformOrigin = "top left";
      page.style.transform = `scale(${scale})`;
      wrap.style.width = naturalWidth * scale + "px";
      wrap.style.height = naturalHeight * scale + "px";
    });
  }

  /* ----------------------------------------------------------------------
     툴바 (인쇄 / PDF로 저장 버튼, 이동 링크)
     ---------------------------------------------------------------------- */
  function bindToolbar() {
    const printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  /* ----------------------------------------------------------------------
     유틸리티
     ---------------------------------------------------------------------- */
  function escapeHtml(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function debounce(fn, wait) {
    let timer = null;
    return function () {
      clearTimeout(timer);
      timer = setTimeout(fn, wait);
    };
  }
})();
