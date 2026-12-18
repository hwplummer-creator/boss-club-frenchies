// Boss Club Frenchies — opening intro, form tabs and submission
(function () {
  // Opening intro: plays the spinning logo once per visit, then fades into the site.
  var intro = document.getElementById('intro');
  var introVideo = document.getElementById('intro-video');
  var seen = false;
  try { seen = sessionStorage.getItem('bcf-intro-seen') === '1'; } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function closeIntro() {
    if (!intro || intro.classList.contains('is-done')) return;
    intro.classList.add('is-done');
    document.body.classList.remove('intro-open');
    try { sessionStorage.setItem('bcf-intro-seen', '1'); } catch (e) {}
    setTimeout(function () { if (introVideo) introVideo.pause(); }, 800);
  }
  if (intro) {
    if (seen || reduce) {
      intro.remove();
    } else {
      document.body.classList.add('intro-open');
      introVideo.poster = introVideo.dataset.poster;
      introVideo.src = introVideo.dataset.src;
      introVideo.preload = 'auto';
      document.getElementById('intro-skip').addEventListener('click', closeIntro);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeIntro(); });
      introVideo.addEventListener('ended', closeIntro);
      introVideo.addEventListener('error', closeIntro);
      var p = introVideo.play();
      if (p && p.catch) p.catch(closeIntro);   // if the browser blocks playback, go straight to the site
      setTimeout(closeIntro, 15000);           // safety net
    }
  }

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
        else { status.textContent = 'Something went wrong. Please try again or message us on Instagram.'; }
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

  // Latest YouTube video: swap the thumbnail for the player on click.
  // The "UU..." playlist is the channel's uploads, so the newest video always plays first.
  var yt = document.getElementById('yt-latest');
  if (yt) {
    yt.addEventListener('click', function (e) {
      e.preventDefault();
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;grid-column:1 / -1;aspect-ratio:16 / 9;border-radius:24px;overflow:hidden;background:#000';
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/videoseries?list=' + yt.dataset.playlist + '&autoplay=1&rel=0';
      f.title = 'Latest Boss Club Frenchies video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
      wrap.appendChild(f);
      yt.replaceWith(wrap);
    });
  }

  // Lazy videos: attach the cover image and video file only when scrolled near
  var lazyVids = document.querySelectorAll('video.lazy-video');
  function wake(v) {
    if (v.dataset.loaded) return;
    v.poster = v.dataset.poster;
    v.src = v.dataset.src;
    v.dataset.loaded = '1';
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { wake(en.target); io.unobserve(en.target); } });
    }, { rootMargin: '400px 0px' });
    lazyVids.forEach(function (v) { io.observe(v); });
  } else {
    lazyVids.forEach(wake);
  }

  // Holiday videos: pause the others when one starts
  // Spinning logo: respect "reduce motion" settings by showing the still frame
  var logo = document.getElementById('logo-spin');
  if (logo && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    logo.removeAttribute('autoplay'); logo.pause();
  }

  var vids = document.querySelectorAll('video[controls]');
  vids.forEach(function (v) {
    v.addEventListener('play', function () { vids.forEach(function (o) { if (o !== v) o.pause(); }); });
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
