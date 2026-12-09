/*
 * BrightStar Academy & Coaching Center — Website #17 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, courses, timetable,
 * admissions, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: admissions show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Timetable tabs (timetable page) --------------------------------- */
  var tabIds = ['tabMorning', 'tabAfternoon', 'tabEvening'];
  var panelIds = ['ttMorning', 'ttAfternoon', 'ttEvening'];
  var tabs = tabIds.map($);
  var panels = panelIds.map($);
  if (tabs[0] && tabs[1] && tabs[2] && panels[0] && panels[1] && panels[2]) {
    tabs.forEach(function (tab, i) {
      on(tab, 'click', function () {
        tabs.forEach(function (t, j) {
          t.classList.toggle('active', j === i);
          t.setAttribute('aria-selected', j === i);
        });
        panels.forEach(function (p, j) { p.hidden = j !== i; });
      });
    });
  }

  /* --- Course filter by category (courses page) ------------------------ */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var cats = (card.getAttribute('data-cats') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 7 courses — fees are monthly, with no hidden charges.'
            : 'Showing ' + shown + ' course' + (shown === 1 ? '' : 's') +
              ' — fees are monthly, with no hidden charges.';
        }
      });
    });
  }

  /* --- Admission form + live fee estimate + reference + WhatsApp ------- */
  var ADMISSION_FEE = 1000;
  var level = 'school';
  var levelPick = $('levelPick');
  var course = $('course'), batch = $('batch'), startDate = $('startDate');
  var plan = $('plan'), sibling = $('sibling');
  var studentName = $('studentName'), parentName = $('parentName'), phone = $('phone');
  var sumStudent = $('sumStudent'), sumCourse = $('sumCourse'), sumBatch = $('sumBatch');
  var sumDate = $('sumDate'), sumFee = $('sumFee'), sumDiscount = $('sumDiscount');
  var sumTotal = $('sumTotal');
  if (course && levelPick) {
    var today = new Date();
    if (startDate) startDate.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function rs(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }
    function months() { return plan && plan.value === 'term' ? 3 : 1; }
    function update() {
      var opt = course.options[course.selectedIndex];
      var fee = Number(course.value);
      var sib = sibling && sibling.checked;
      var term = months() === 3;
      var discounted = fee;
      var discParts = [];
      if (sib) { discounted = Math.round(discounted * 0.9); discParts.push('Sibling 10% off'); }
      if (term) { discounted = Math.round(discounted * 0.95); discParts.push('Term 5% off'); }
      var firstPayment = ADMISSION_FEE + discounted * months();
      if (sumStudent) sumStudent.textContent = studentName && studentName.value.trim() ? studentName.value.trim() : '—';
      if (sumCourse) sumCourse.textContent = opt.getAttribute('data-label');
      if (sumBatch && batch) sumBatch.textContent = batch.value;
      if (sumDate && startDate) sumDate.textContent = fmtDate(startDate.value);
      if (sumFee) sumFee.textContent = rs(fee) + (months() === 3 ? ' × 3 months' : ' / month');
      if (sumDiscount) sumDiscount.textContent = discParts.length ? discParts.join(' + ') + ' — ' + rs(discounted) + '/month' : '—';
      if (sumTotal) sumTotal.textContent = rs(firstPayment);
    }
    function applyLevel(lv) {
      level = lv;
      var firstVisible = null;
      Array.prototype.forEach.call(course.options, function (o) {
        var show = o.getAttribute('data-level') === lv;
        o.hidden = !show;
        if (show && !firstVisible) firstVisible = o;
      });
      if (firstVisible && course.options[course.selectedIndex].hidden) {
        course.value = firstVisible.value;
      }
      update();
    }
    levelPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      levelPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      applyLevel(e.target.getAttribute('data-level'));
    });
    [course, batch, startDate, plan].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    if (sibling) sibling.addEventListener('change', update);
    if (studentName) studentName.addEventListener('input', update);
    applyLevel('school');

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var admForm = $('admForm');
    if (admForm) admForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!studentName.value.trim() || !parentName.value.trim() || !phone.value.trim() || !startDate.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in the student\u2019s name, parent/guardian name, mobile number and a preferred start date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Admission reference, e.g. BS-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'BS-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Admission request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + parentName.value.trim() + '! '));
      box.appendChild(msgEl('b', studentName.value.trim()));
      box.appendChild(msgText(' is registered for '));
      box.appendChild(msgEl('b', sumCourse.textContent));
      box.appendChild(msgText(' (' + batch.value + ') starting '));
      box.appendChild(msgEl('b', fmtDate(startDate.value)));
      box.appendChild(msgText('. First payment: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText(' (includes Rs. 1,000 admission fee). Your admission reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm — and your free trial class is booked for the first day.'));
      // WhatsApp confirmation: opens a pre-filled message to the academy.
      if (waWrap && waLink) {
        var msg = 'Hello BrightStar Academy! I would like to confirm admission ' + ref + ': ' +
          studentName.value.trim() + ' — ' + sumCourse.textContent +
          ' (' + batch.value + ') starting ' + fmtDate(startDate.value) +
          '. First payment: ' + sumTotal.textContent + '. Parent: ' + parentName.value.trim() + '.';
        waLink.href = 'https://wa.me/923007654321?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during academy hours. For admissions, call 0300 765 4321.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Academy Open Now" only during the academy's own --- */
  /* opening hours (see the hours table); otherwise closed. Times are   */
  /* minutes after midnight: 8:00=480, 20:00=1200, Fri break 13:00=780  */
  /* to 15:00=900, Sunday closed.                                      */
  function academyOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                                // Sunday closed
    if (dow === 5) return within(480, 780) || within(900, 1200); // Friday 8–1 and 3–8
    return within(480, 1200);                                   // Mon–Thu & Sat 8:00 AM – 8:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = academyOpenAt(new Date());
      statusTitle.textContent = open ? 'Academy Open Now' : 'Academy Closed — Opens 8:00 AM';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
