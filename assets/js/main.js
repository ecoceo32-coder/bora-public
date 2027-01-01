/* BORA 공공조달 도입 안내 — 페이지 동작
   - 상담 폼: 공용 Google Apps Script 접수 웹앱(assets/js/intake.js)으로 전송
   - 개인정보 모달, 등장 애니메이션, 유입경로 기록 */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  document.documentElement.classList.add("js");

  /* ---------- 유입경로 ---------- */
  try {
    var params = new URLSearchParams(window.location.search);
    var src = params.get("utm_source") || params.get("ref");
    var sourceField = $("#f-source");
    if (src && sourceField) sourceField.value = src;
  } catch (e) {}

  /* ---------- 등장 애니메이션 ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = $$(".card, .mini-card, .case, .track, .steps li, .b-card, .op, .place-group, .mode, .vert");
  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 개인정보 모달 ---------- */
  var modal = $("#privacy-modal");
  var lastFocus = null;
  function openModal(id) {
    var m = id ? $(id) : modal;
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.style.overflow = "hidden";
    var btn = $(".modal-close", m);
    if (btn) btn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* 다국어 전환으로 문장이 다시 그려져도 동작하도록 문서 단위 위임으로 처리한다. */
  document.addEventListener("click", function (e) {
    var opener = e.target.closest && e.target.closest("[data-modal-open]");
    if (opener) { openModal(opener.getAttribute("data-modal-open")); return; }
    var closer = e.target.closest && e.target.closest("[data-close]");
    if (closer) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  /* ---------- 좌상단 로고: 홈에서는 맨 위로, 하위 페이지에서는 홈(/)으로 ---------- */
  /* 로고는 href="/" 이라 하위 페이지에서는 그대로 이동하고, 홈에서만 새로고침 없이
     맨 위로 부드럽게 올라간다. (스크롤 내린 상태에서도 항상 동작) */
  document.addEventListener("click", function (e) {
    var brand = e.target.closest && e.target.closest("a.brand");
    if (!brand) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!/^\/(index\.html)?$/.test(window.location.pathname)) return;
    e.preventDefault();
    if (window.location.hash) {
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (err) {}
    }
    var smooth = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  });

  /* ---------- 상담 폼 ---------- */
  var form = $("#apply-form");
  if (!form) return;
  var submitBtn = $("#submit-btn");
  var formNote = $("#form-note");
  var formFallback = $("#form-fallback");
  var fallbackMail = $("#fallback-mail");
  var emailCopy = $("#f-email-copy");
  var emailInput = $("#f-email");
  var INTAKE_SITE = "BORA 공공조달";
  var INTAKE_FORM = "도입·수의계약 상담";
  var SEND_TIMEOUT = 120000;
  var NOTE_DEFAULT = "접수 즉시 자료 열람 화면으로 이동하며, 영업일 기준 1일 이내에 담당자가 회신합니다.";
  var SUBMIT_LABEL = submitBtn ? submitBtn.textContent : "자료 받기 · 상담 신청";
  var submitting = false;
  var slowTimer = null, verySlowTimer = null;

  function showNote(text, isError) {
    if (!formNote) return;
    formNote.textContent = text;
    formNote.classList.toggle("is-error", !!isError);
  }
  function setSending(on) {
    if (!submitBtn) return;
    submitBtn.disabled = !!on;
    submitBtn.textContent = on ? "전송 중…" : SUBMIT_LABEL;
    if (on) submitBtn.setAttribute("aria-busy", "true");
    else submitBtn.removeAttribute("aria-busy");
  }
  function clearTimers() {
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    if (verySlowTimer) { clearTimeout(verySlowTimer); verySlowTimer = null; }
  }
  function fieldPairs() {
    var pairs = [];
    $$("input[name], select[name], textarea[name]", form).forEach(function (el) {
      if (el.type === "checkbox" && !el.checked) return;
      if (el.name === "_gotcha" || el.name === "_honey") return;
      if (el.type === "text" && el.classList.contains("hp")) return;
      if (!el.value) return;
      var label = el.name;
      pairs.push([label, el.value]);
    });
    return pairs;
  }
  function mailtoHref() {
    var org = $("#f-org");
    var subject = "[BORA 공공조달] 도입 상담" + (org && org.value ? " - " + org.value : "");
    var body = fieldPairs().map(function (p) { return p[0] + ": " + p[1]; }).join("\n");
    return "mailto:info@bora.ai.kr?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function goThanks() {
    clearTimers();
    window.location.replace("thanks.html");
  }
  function showFallbackLinks() {
    if (!formFallback) return;
    if (fallbackMail) fallbackMail.href = mailtoHref();
    formFallback.hidden = false;
  }
  function submitFailed() {
    submitting = false;
    clearTimers();
    setSending(false);
    showNote("전송이 확인되지 않았습니다. 다시 한 번 눌러 주세요. 계속 안 되면 아래 이메일로 보내 주세요.", true);
    showFallbackLinks();
  }
  function submitByAjax() {
    submitting = true;
    setSending(true);
    showNote("상담 신청서를 보내는 중입니다. 창을 닫지 말아 주세요.", false);
    if (formFallback) formFallback.hidden = true;
    slowTimer = setTimeout(function () { showNote("전송이 평소보다 조금 오래 걸리고 있습니다. 잠시만 기다려 주세요.", false); }, 8000);
    verySlowTimer = setTimeout(function () {
      showNote("전송이 지연되고 있습니다. 이 화면이 그대로이면 아래 이메일로도 보내 주세요.", false);
      showFallbackLinks();
    }, 45000);
    var timer = setTimeout(submitFailed, SEND_TIMEOUT);
    window.Intake.sendForm(INTAKE_SITE, INTAKE_FORM, form).then(function (ok) {
      clearTimeout(timer);
      if (ok) goThanks();
      else submitFailed();
    });
  }
  function resetFormState() {
    submitting = false;
    clearTimers();
    setSending(false);
    showNote(NOTE_DEFAULT, false);
    if (formFallback) formFallback.hidden = true;
  }

  form.addEventListener("submit", function (e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
      showNote("필수 항목을 확인해 주세요.", true);
      return;
    }
    if (emailCopy && emailInput) emailCopy.value = emailInput.value.trim();
    e.preventDefault();
    if (submitting) return;
    if (window.Intake && window.Intake.isBot && window.Intake.isBot(form)) {
      submitting = true;
      setSending(true);
      showNote("상담 신청서를 보내는 중입니다.", false);
      setTimeout(goThanks, 700);
      return;
    }
    submitByAjax();
  });

  form.addEventListener("input", function () {
    if (submitting) return;
    if (formNote && formNote.classList.contains("is-error")) {
      showNote(NOTE_DEFAULT, false);
      if (formFallback) formFallback.hidden = true;
    }
  });

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) resetFormState();
  });

  resetFormState();
})();
