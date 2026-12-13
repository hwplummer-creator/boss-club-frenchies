// Boss Club Frenchies — form tabs and submission
(function () {
  var copy = {
    puppy:  { type: 'Puppy waitlist',          notes: 'Tell us about your household and why a Frenchie', submit: 'Send my application' },
    senior: { type: 'Adopt / foster a senior', notes: 'What kind of senior would fit your home?',         submit: 'Send adoption interest' },
    rehome: { type: 'Rehome my dog',           notes: 'Tell us about their health, habits and personality', submit: 'Ask for rehoming help' }
  };
  var tabs = document.querySelectorAll('.tab');
  var groups = document.querySelectorAll('.mode-fields');

  function setMode(mode) {
    tabs.forEach(function (t) {
      var on = t.dataset.mode === mode;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    groups.forEach(function (g) {
      var on = g.dataset.mode === mode;
      g.hidden = !on;
      g.querySelectorAll('input, select, textarea').forEach(function (f) { f.disabled = !on; });
    });
    document.getElementById('notes-label').textContent = copy[mode].notes;
    document.getElementById('submit-label').textContent = copy[mode].submit;
    document.getElementById('inquiry-type').value = copy[mode].type;
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setMode(t.dataset.mode); }); });
  setMode('puppy');

  // Send the form without leaving the page (works with Formspree)
  var form = document.getElementById('apply-form');
  var status = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      e.preventDefault();
      status.hidden = false;
      status.textContent = 'The form is not connected yet — add your Formspree form ID in index.html.';
      return;
    }
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        status.hidden = false;
        if (r.ok) { status.textContent = "Thank you! We'll be in touch soon."; form.reset(); setMode('puppy'); }
        else { status.textContent = 'Something went wrong. Please try again or message us on TikTok.'; }
      })
      .catch(function () { status.hidden = false; status.textContent = 'Network error. Please try again.'; })
      .finally(function () { btn.disabled = false; });
  });

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
