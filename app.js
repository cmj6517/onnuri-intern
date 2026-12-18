/* ==========================================================================
   미래내일 일경험 지원사업 · 기업 참여 안내
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------------- 로고 마퀴 이어붙이기 ---------------- */
  var marqueeSource = $("#marqueeSource");
  if (marqueeSource && marqueeSource.parentNode) {
    var marqueeClone = marqueeSource.cloneNode(true);
    marqueeClone.removeAttribute("id");
    marqueeClone.setAttribute("aria-hidden", "true");
    marqueeSource.parentNode.appendChild(marqueeClone);
  }

  /* ---------------- 상단 공지 닫기 ---------------- */
  var noticeBar = $("#noticeBar");
  var noticeClose = $("#noticeClose");
  if (noticeClose && noticeBar) {
    noticeClose.addEventListener("click", function () {
      noticeBar.hidden = true;
    });
  }

  /* ---------------- 헤더 그림자 ---------------- */
  var header = $("#siteHeader");
  var onScrollHeader = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------------- 모바일 메뉴 ---------------- */
  var navToggle = $("#navToggle");
  var mobileMenu = $("#mobileMenu");
  var closeMenu = function () {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  };
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });
    $$("a, button", mobileMenu).forEach(function (el) {
      el.addEventListener("click", closeMenu);
    });
  }

  /* ---------------- 부드러운 스크롤 ---------------- */
  $$("[data-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var target = document.querySelector(btn.getAttribute("data-scroll"));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function () {
      closeMenu();
    });
  });

  /* ---------------- 지원금 계산기 ---------------- */
  var calcState = { people: 1, type: "normal" };
  var RATES = {
    normal: { grant: 400000, mentor: 300000 },
    social: { grant: 800000, mentor: 600000 }
  };
  var YOUTH_WEEKLY = 375000;
  var WEEKS = 8;

  var calcPeople = $("#calcPeople");
  var calcGrant = $("#calcGrant");
  var calcMentor = $("#calcMentor");
  var calcTotal = $("#calcTotal");
  var calcYouth = $("#calcYouth");
  var calcGrantUnit = $("#calcGrantUnit");
  var calcMentorUnit = $("#calcMentorUnit");

  var won = function (n) {
    var man = n / 10000;
    var str = Number.isInteger(man) ? String(man) : man.toFixed(1);
    return str + "만 원";
  };

  function renderCalc() {
    var rate = RATES[calcState.type];
    var people = calcState.people;
    var grant = rate.grant * people;
    var mentorNet = Math.round(rate.mentor * people * 0.912);
    var youth = YOUTH_WEEKLY * people * WEEKS;

    if (calcPeople) calcPeople.textContent = String(people);
    if (calcGrant) calcGrant.textContent = won(grant);
    if (calcMentor) calcMentor.textContent = won(mentorNet);
    if (calcTotal) calcTotal.textContent = won(grant + mentorNet);
    if (calcYouth) calcYouth.textContent = won(youth);

    if (calcGrantUnit) {
      calcGrantUnit.textContent =
        "1인 " + won(rate.grant) + (people > 1 ? " × " + people + "명" : "");
    }
    if (calcMentorUnit) {
      calcMentorUnit.textContent =
        "1인 " + won(rate.mentor) + " · 세전 8.8% 공제 후";
    }
  }

  $$(".stepper__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var step = parseInt(btn.getAttribute("data-step"), 10) || 0;
      calcState.people = Math.min(20, Math.max(1, calcState.people + step));
      renderCalc();
    });
  });

  $$(".segmented__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      calcState.type = btn.getAttribute("data-type");
      $$(".segmented__btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCalc();
    });
  });
  renderCalc();

  /* ---------------- 아코디언 ---------------- */
  $$(".accordion__q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
      var item = btn.closest(".accordion__item");
      if (item) item.classList.toggle("is-open", !open);
    });
  });

  /* ---------------- Top 버튼 ---------------- */
  var toTop = $("#toTop");
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    var onScrollTop = function () {
      toTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });
    onScrollTop();
  }

  /* ---------------- 등장 애니메이션 & 카운트업 ---------------- */
  var revealEls = $$(".reveal");
  var runCount = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var start = null;
    var dur = 1100;
    var tick = function (ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) : String(Math.round(value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          $$("[data-count]", entry.target).forEach(function (num) {
            if (!num.dataset.done) {
              num.dataset.done = "1";
              runCount(num);
            }
          });
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
      $$("[data-count]", el).forEach(runCount);
    });
  }

  /* ---------------- 모달 ---------------- */
  var modal = $("#applyModal");
  var formView = $("#applyFormView");
  var doneView = $("#applyDoneView");
  var form = $("#applyForm");
  var formError = $("#formError");
  var submitBtn = $("#applySubmit");
  var lastFocused = null;

  var FORM_ENDPOINT = "https://formsubmit.co/ajax/de1b501db0481da12c1d4bd152efac27";

  function openModal(mode) {
    if (!modal) return;
    lastFocused = document.activeElement;
    formView.hidden = false;
    doneView.hidden = true;
    if (formError) formError.hidden = true;
    var eyebrow = $("#applyEyebrow");
    var title = $("#applyTitle");
    if (eyebrow) eyebrow.textContent = mode === "consult" ? "간편 상담" : "기업 참여 신청";
    if (title) {
      title.textContent =
        mode === "consult" ? "궁금한 점을 남겨 주세요" : "참여 상담을 신청합니다";
    }
    // 계산기 조건 반영
    var fPeople = $("#fPeople");
    var fType = $("#fType");
    if (fPeople) {
      var match = Array.prototype.slice
        .call(fPeople.options)
        .filter(function (o) {
          return parseInt(o.value, 10) === calcState.people;
        })[0];
      if (match) fPeople.value = match.value;
      else if (calcState.people > 5) fPeople.value = "5명 이상";
    }
    if (fType) fType.value = calcState.type === "social" ? "사회참여형" : "일반형";

    modal.hidden = false;
    document.body.classList.add("is-locked");
    closeMenu();
    var firstInput = modal.querySelector("input, select, textarea, button");
    if (firstInput) window.setTimeout(function () { firstInput.focus(); }, 60);
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  $$("[data-open-apply]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-open-apply"));
    });
  });
  $$("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    if (e.key !== "Tab" || !modal || modal.hidden) return;
    var focusables = $$(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      modal
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------------- 신청 폼 ---------------- */
  var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var phoneOk = /^[0-9+\-\s()]{8,20}$/;

  function setError(msg) {
    if (!formError) return;
    if (msg) {
      formError.textContent = msg;
      formError.hidden = false;
    } else {
      formError.hidden = true;
      formError.textContent = "";
    }
  }

  function validate() {
    var checks = [
      { el: $("#fCompany"), ok: function (v) { return v.length > 0; }, msg: "기업명을 입력해 주세요." },
      { el: $("#fName"), ok: function (v) { return v.length > 0; }, msg: "담당자명을 입력해 주세요." },
      { el: $("#fPhone"), ok: function (v) { return phoneOk.test(v); }, msg: "연락처를 정확히 입력해 주세요." },
      { el: $("#fEmail"), ok: function (v) { return emailOk.test(v); }, msg: "이메일 주소를 정확히 입력해 주세요." }
    ];
    for (var i = 0; i < checks.length; i++) {
      var c = checks[i];
      if (!c.el) continue;
      var value = c.el.value.trim();
      var valid = c.ok(value);
      c.el.classList.toggle("is-invalid", !valid);
      if (!valid) {
        setError(c.msg);
        c.el.focus();
        return null;
      }
    }
    var agree = $("#fAgree");
    if (agree && !agree.checked) {
      setError("개인정보 수집·이용에 동의해 주세요.");
      agree.focus();
      return null;
    }
    setError(null);
    return true;
  }

  function summaryRows() {
    var people = ($("#fPeople") || {}).value || "-";
    var type = ($("#fType") || {}).value || "-";
    return [
      ["기업명", ($("#fCompany") || {}).value || "-"],
      ["담당자", ($("#fName") || {}).value || "-"],
      ["연락처", ($("#fPhone") || {}).value || "-"],
      ["이메일", ($("#fEmail") || {}).value || "-"],
      ["참여 인원", people],
      ["참여 유형", type]
    ];
  }

  function showDone() {
    var wrap = $("#doneSummary");
    if (wrap) {
      wrap.innerHTML = "";
      summaryRows().forEach(function (row) {
        var div = document.createElement("div");
        var dt = document.createElement("dt");
        var dd = document.createElement("dd");
        dt.textContent = row[0];
        dd.textContent = row[1];
        div.appendChild(dt);
        div.appendChild(dd);
        wrap.appendChild(div);
      });
    }
    formView.hidden = true;
    doneView.hidden = false;
    var panel = modal.querySelector(".modal__panel");
    if (panel) panel.scrollTop = 0;
    var confirmBtn = doneView.querySelector("button");
    if (confirmBtn) window.setTimeout(function () { confirmBtn.focus(); }, 60);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;

      var payload = {
        "기업명": ($("#fCompany") || {}).value || "",
        "담당자명": ($("#fName") || {}).value || "",
        "연락처": ($("#fPhone") || {}).value || "",
        "이메일": ($("#fEmail") || {}).value || "",
        "참여 인원": ($("#fPeople") || {}).value || "",
        "참여 유형": ($("#fType") || {}).value || "",
        "문의 내용": ($("#fMessage") || {}).value || "",
        _subject: "[미래내일 일경험] 참여 상담 신청",
        _template: "table",
        _captcha: "false"
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "접수 중…";
      }
      setError(null);

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          // FormSubmit은 접수 거부 시에도 200을 반환하므로 success 값을 함께 확인한다
          if (data && String(data.success) === "true") {
            showDone();
          } else {
            throw new Error("submission_rejected");
          }
        })
        .catch(function () {
          setError(
            "접수 전송이 지연되고 있습니다. 잠시 후 다시 시도하시거나 1644-5641로 전화 주시면 바로 접수해 드립니다."
          );
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "신청 접수하기";
          }
        });
    });
  }

  // 입력 시 오류 표시 정리
  $$("#applyForm input, #applyForm textarea").forEach(function (el) {
    el.addEventListener("input", function () {
      el.classList.remove("is-invalid");
      if (formError && !formError.hidden) setError(null);
    });
  });
})();
