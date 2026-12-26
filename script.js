/* =========================================================================
   MANISHA & ASHIS · INTERACTIVE RETRO WEDDING PATRIKA SCRIPT
   ========================================================================= */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STORAGE_KEY = 'manisha_ashis_rsvps_v2';

  /* -----------------------------------------------------------------------
     1. TOAST HELPER
  ----------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* -----------------------------------------------------------------------
     2. MOBILE MENU DRAWER
  ----------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -----------------------------------------------------------------------
     3. LIVE WEDDING COUNTDOWN TIMER (IST: +05:30)
  ----------------------------------------------------------------------- */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdStatus = document.getElementById('countdown-status');

  const day1Start = new Date('2027-01-16T09:00:00+05:30').getTime();
  const weddingEnd = new Date('2027-01-18T23:59:59+05:30').getTime();

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    if (!cdDays) return;
    const now = Date.now();

    if (now < day1Start) {
      const diff = day1Start - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      cdDays.textContent = pad2(days);
      cdHours.textContent = pad2(hours);
      cdMins.textContent = pad2(mins);
      cdSecs.textContent = pad2(secs);
      if (cdStatus) {
        cdStatus.textContent = 'Until Day 1 · Haldi Kalash & Matkod · 16/01/2027';
      }
    } else if (now <= weddingEnd) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      if (cdStatus) {
        cdStatus.textContent = 'Celebrations Are Underway! Welcome to Singhania Marriage Hall, Asansol.';
      }
    } else {
      cdDays.textContent = '♥';
      cdHours.textContent = 'M';
      cdMins.textContent = '&';
      cdSecs.textContent = 'A';
      if (cdStatus) {
        cdStatus.textContent = 'Forever Begins · Manisha & Ashis · Married January 2027';
      }
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -----------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
  ----------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------------------------------------
     5. AMBIENT ROSE PETALS & GOLDEN STARDUST CANVAS
  ----------------------------------------------------------------------- */
  const canvas = document.getElementById('petals-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticle(randomY) {
      const isSparkle = Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -15,
        size: isSparkle ? 1.3 + Math.random() * 1.9 : 3.5 + Math.random() * 4.5,
        speedY: isSparkle ? 0.25 + Math.random() * 0.45 : 0.4 + Math.random() * 0.7,
        speedX: (Math.random() - 0.5) * 0.45,
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.02,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        isSparkle,
        color: isSparkle
          ? 'rgba(201, 157, 74, 0.55)'
          : Math.random() < 0.5
            ? 'rgba(217, 155, 38, 0.28)'
            : 'rgba(139, 46, 46, 0.20)'
      };
    }

    function initParticles() {
      const count = window.innerWidth < 640 ? 22 : 38;
      particles = Array.from({ length: count }, () => createParticle(true));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayAngle += p.swaySpeed;
        p.x += p.speedX + Math.sin(p.swayAngle) * 0.35;
        p.y += p.speedY;
        p.rot += p.rotSpeed;

        if (p.y > height + 20 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.isSparkle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      requestAnimationFrame(drawFrame);
    }

    resizeCanvas();
    initParticles();
    drawFrame();
    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });
  }

  /* -----------------------------------------------------------------------
     6. CEREMONY DAY FILTER TABS
  ----------------------------------------------------------------------- */
  const dayTabs = document.querySelectorAll('.day-tab');
  const dayCards = document.querySelectorAll('[data-day-card]');

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedDay = tab.getAttribute('data-day');

      dayTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      dayCards.forEach((card) => {
        const match = selectedDay === 'all' || card.getAttribute('data-day-card') === selectedDay;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* -----------------------------------------------------------------------
     7. WEDDING SONG PLAYER (KUDMAYI — HIGHLIGHT & FULL SONG)
  ----------------------------------------------------------------------- */
  const weddingAudio = document.getElementById('wedding-audio');
  const songToggleBtn = document.getElementById('song-toggle');
  const songPlayBtn = document.getElementById('song-play-btn');
  const songDisc = document.getElementById('song-disc');
  const songStatusText = document.getElementById('song-status-text');
  const songProgressTrack = document.getElementById('song-progress-track');
  const songProgressFill = document.getElementById('song-progress-fill');
  const songTimeDisplay = document.getElementById('song-time-display');
  const songModeBtns = document.querySelectorAll('.song-mode-btn');

  let activeModeLabel = 'Best Part';

  function formatSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function syncSongUi() {
    if (!weddingAudio) return;
    const isPlaying = !weddingAudio.paused && !weddingAudio.ended;

    if (songToggleBtn) {
      songToggleBtn.setAttribute('aria-pressed', String(isPlaying));
      const lbl = songToggleBtn.querySelector('.song-pill-label');
      if (lbl) lbl.textContent = isPlaying ? 'Playing' : 'Play Song';
    }
    if (songPlayBtn) {
      songPlayBtn.textContent = isPlaying ? 'Pause Song' : 'Play Song';
    }
    if (songDisc) {
      songDisc.classList.toggle('spinning', isPlaying);
    }
    if (songStatusText) {
      songStatusText.textContent = isPlaying
        ? `Now playing (${activeModeLabel}) · “Salma sitaaron waali...”`
        : '“Teri kudmayi ke din aa gaye...” · Press play';
    }
  }

  async function toggleWeddingSong() {
    if (!weddingAudio) return;
    if (weddingAudio.paused) {
      try {
        await weddingAudio.play();
      } catch (_) {
        showToast('Tap Play Song to start the wedding track.');
      }
    } else {
      weddingAudio.pause();
    }
    syncSongUi();
  }

  if (songToggleBtn) songToggleBtn.addEventListener('click', toggleWeddingSong);
  if (songPlayBtn) songPlayBtn.addEventListener('click', toggleWeddingSong);

  if (weddingAudio) {
    weddingAudio.addEventListener('play', syncSongUi);
    weddingAudio.addEventListener('pause', syncSongUi);
    weddingAudio.addEventListener('timeupdate', () => {
      const dur = weddingAudio.duration || 0;
      const cur = weddingAudio.currentTime || 0;
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      if (songProgressFill) songProgressFill.style.width = `${pct}%`;
      if (songProgressTrack) songProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (songTimeDisplay) songTimeDisplay.textContent = `${formatSec(cur)} / ${formatSec(dur || 66)}`;
    });
    weddingAudio.addEventListener('loadedmetadata', () => {
      if (songTimeDisplay) {
        songTimeDisplay.textContent = `0:00 / ${formatSec(weddingAudio.duration || 66)}`;
      }
    });
  }

  if (songProgressTrack && weddingAudio) {
    songProgressTrack.addEventListener('click', (e) => {
      const rect = songProgressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (Number.isFinite(weddingAudio.duration)) {
        weddingAudio.currentTime = ratio * weddingAudio.duration;
      }
    });
  }

  songModeBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!weddingAudio) return;
      const nextSrc = btn.getAttribute('data-song-src');
      const nextLabel = btn.getAttribute('data-song-label') || 'Best Part';
      const wasPlaying = !weddingAudio.paused;

      songModeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeModeLabel = nextLabel;

      if (nextSrc && weddingAudio.getAttribute('src') !== nextSrc) {
        weddingAudio.setAttribute('src', nextSrc);
        weddingAudio.load();
        if (songProgressFill) songProgressFill.style.width = '0%';
        if (wasPlaying) {
          try {
            await weddingAudio.play();
          } catch (_) {}
        }
      }
      syncSongUi();
    });
  });

  /* -----------------------------------------------------------------------
     8. ARCHIVAL PORTRAIT LIGHTBOX
  ----------------------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const lightboxItems = [];
  const seenSrcs = new Set();

  document.querySelectorAll('[data-lightbox]').forEach((img) => {
    const src = img.getAttribute('data-lightbox');
    const caption = img.getAttribute('data-caption') || img.alt || '';
    if (!seenSrcs.has(src)) {
      seenSrcs.add(src);
      lightboxItems.push({ src, caption, alt: img.alt });
    }
    img.addEventListener('click', () => {
      const idx = lightboxItems.findIndex((item) => item.src === src);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  let currentLightboxIndex = 0;

  function openLightbox(index) {
    if (!lightboxModal || !lightboxItems.length) return;
    currentLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => openLightbox(currentLightboxIndex + 1));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  /* -----------------------------------------------------------------------
     8. WAX-SEALED PATRIKA MODAL
  ----------------------------------------------------------------------- */
  const patrikaModal = document.getElementById('patrika-modal');
  const openPatrikaBtn = document.getElementById('open-patrika-modal');
  const closePatrikaBtn = document.getElementById('close-patrika-modal');
  const modalRsvpJump = document.getElementById('modal-rsvp-jump');

  function openPatrikaModal() {
    if (!patrikaModal) return;
    patrikaModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closePatrikaModal() {
    if (!patrikaModal) return;
    patrikaModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (openPatrikaBtn) openPatrikaBtn.addEventListener('click', openPatrikaModal);
  if (closePatrikaBtn) closePatrikaBtn.addEventListener('click', closePatrikaModal);
  if (modalRsvpJump) modalRsvpJump.addEventListener('click', closePatrikaModal);
  if (patrikaModal) {
    patrikaModal.addEventListener('click', (e) => {
      if (e.target === patrikaModal) closePatrikaModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closePatrikaModal();
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex + 1);
    }
  });

  /* -----------------------------------------------------------------------
     9. DOWNLOAD REAL .ICS CALENDAR FILE FOR ALL 3 WEDDING DAYS
  ----------------------------------------------------------------------- */
  function downloadWeddingIcs() {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Manisha-Ashis-Wedding//Patrika-2027//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:manisha-ashis-day1-20270116@asansol',
      'DTSTAMP:20261221T120000Z',
      'DTSTART;VALUE=DATE:20270116',
      'DTEND;VALUE=DATE:20270117',
      'SUMMARY:Haldi Kalash & Matkod — Manisha & Ashis',
      'LOCATION:Singhania Marriage Hall (Singhania Bhawan), 98 N.S. Road, Pathak Bari, Asansol 713301',
      'DESCRIPTION:Day 1 of Manisha & Ashis Wedding Celebrations (Saturday, 16/01/2027).',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:manisha-ashis-day2-20270117@asansol',
      'DTSTAMP:20261221T120000Z',
      'DTSTART;VALUE=DATE:20270117',
      'DTEND;VALUE=DATE:20270118',
      'SUMMARY:Mehandi, Sangit & Ghritdhari — Manisha & Ashis',
      'LOCATION:Singhania Marriage Hall (Singhania Bhawan), 98 N.S. Road, Pathak Bari, Asansol 713301',
      'DESCRIPTION:Day 2 of Manisha & Ashis Wedding Celebrations (Sunday, 17/01/2027).',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:manisha-ashis-day3-20270118@asansol',
      'DTSTAMP:20261221T120000Z',
      'DTSTART;VALUE=DATE:20270118',
      'DTEND;VALUE=DATE:20270119',
      'SUMMARY:Subh Vivah & Pritibhoj — Manisha & Ashis',
      'LOCATION:Singhania Marriage Hall (Singhania Bhawan), 98 N.S. Road, Pathak Bari, Asansol 713301',
      'DESCRIPTION:Day 3 Sacred Wedding & Grand Feast of Manisha & Ashis (Monday, 18/01/2027).',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Manisha-Ashis-Wedding-Jan2027.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Wedding dates (.ics) downloaded!');
  }

  ['download-ics-hero', 'download-ics-rsvp', 'modal-ics-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', downloadWeddingIcs);
  });

  /* -----------------------------------------------------------------------
     10. COPY VENUE, PHOTO SWITCHER & SHARE INVITATION
  ----------------------------------------------------------------------- */
  const copyVenueBtn = document.getElementById('copy-venue-btn');
  const shareInviteBtn = document.getElementById('share-invite-btn');

  async function copyTextSafe(text, toastMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showToast(toastMsg);
    } catch (_) {
      showToast('Venue: Singhania Marriage Hall, Asansol');
    }
  }

  if (copyVenueBtn) {
    copyVenueBtn.addEventListener('click', () => {
      copyTextSafe(
        'Singhania Marriage Hall (Singhania Bhawan), 98, N.S. Road, Pathak Bari, Asansol, West Bengal 713301',
        'Venue address copied to clipboard!'
      );
    });
  }

  const venuePhotoImg = document.getElementById('venue-photo-img');
  const venueThumbBtns = document.querySelectorAll('.venue-thumb-btn');
  if (venuePhotoImg && venueThumbBtns.length) {
    venueThumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSrc = btn.getAttribute('data-venue-src');
        const nextAlt = btn.getAttribute('data-venue-alt');
        if (nextSrc) venuePhotoImg.src = nextSrc;
        if (nextAlt) venuePhotoImg.alt = nextAlt;
        venueThumbBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  if (shareInviteBtn) {
    shareInviteBtn.addEventListener('click', async () => {
      const shareText =
        'You are warmly invited to the wedding of Manisha & Ashis!\n' +
        '16/01/2027 (Sat): Haldi Kalash & Matkod\n' +
        '17/01/2027 (Sun): Mehandi, Sangit & Ghritdhari\n' +
        '18/01/2027 (Mon): Subh Vivah & Pritibhoj\n' +
        'Venue: Singhania Marriage Hall, Asansol';

      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Manisha & Ashis · Wedding Invitation (16–18 Jan 2027)',
            text: shareText,
            url: window.location.href
          });
          return;
        } catch (_) {}
      }
      copyTextSafe(shareText, 'Invitation summary copied to share!');
    });
  }

  /* -----------------------------------------------------------------------
     11. RSVP FORM & ASHIRWAD BLESSINGS WALL (LOCALSTORAGE PERSISTED)
  ----------------------------------------------------------------------- */
  const rsvpForm = document.getElementById('rsvp-form');
  const blessingsList = document.getElementById('blessings-list');
  const rsvpCounter = document.getElementById('rsvp-counter');
  const formFeedback = document.getElementById('form-feedback');
  const printBtn = document.getElementById('print-patrika-btn');

  const starterBlessings = [
    {
      id: 'starter-1',
      name: 'Family Elders (Sample Welcome Note)',
      side: 'Both Families',
      count: 4,
      days: ['16/01 Haldi Kalash & Matkod', '17/01 Mehandi, Sangit & Ghritdhari', '18/01 Subh Vivah & Pritibhoj'],
      blessing: 'May Manisha & Ashis walk together in endless happiness, grace, and lifelong togetherness.'
    },
    {
      id: 'starter-2',
      name: 'Sangeet Crew (Sample Note)',
      side: "Bride's Family & Friends",
      count: 2,
      days: ['17/01 Mehandi, Sangit & Ghritdhari', '18/01 Subh Vivah & Pritibhoj'],
      blessing: 'Saving all our favorite retro tracks for 17th Jan Sangit night at Singhania Marriage Hall!'
    }
  ];

  function loadRsvps() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return starterBlessings.slice();
  }

  function saveRsvps(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderBlessings() {
    if (!blessingsList || !rsvpCounter) return;
    const entries = loadRsvps();
    const totalGuests = entries.reduce((sum, item) => sum + (Number(item.count) || 1), 0);
    rsvpCounter.textContent = `${totalGuests} Guests Listed`;

    blessingsList.innerHTML = entries
      .map(
        (item) => `
      <article class="blessing-item">
        <div class="blessing-top">
          <strong>${escapeHtml(item.name)} (${Number(item.count) || 1})</strong>
          <span class="blessing-side typewriter">${escapeHtml(item.side)}</span>
        </div>
        <p class="blessing-text">${escapeHtml(item.blessing)}</p>
        <div class="blessing-days typewriter">Attending: ${escapeHtml((item.days || []).join(' · '))}</div>
      </article>
    `
      )
      .join('');
  }

  renderBlessings();

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('guest-name');
      const sideSelect = document.getElementById('guest-side');
      const countInput = document.getElementById('guest-count');
      const blessingInput = document.getElementById('guest-blessing');

      const name = (nameInput.value || '').trim();
      const checkedDays = Array.from(rsvpForm.querySelectorAll('input[name="days"]:checked')).map((c) => c.value);

      if (!name) {
        formFeedback.textContent = 'Please enter your name before stamping your RSVP.';
        nameInput.focus();
        return;
      }

      if (!checkedDays.length) {
        formFeedback.textContent = 'Please select at least one ceremony day.';
        return;
      }

      const newEntry = {
        id: 'rsvp-' + Date.now(),
        name,
        side: sideSelect.value,
        count: Math.max(1, Math.min(20, Number(countInput.value) || 1)),
        days: checkedDays,
        blessing:
          (blessingInput.value || '').trim() ||
          'Sending heartfelt blessings and best wishes to Manisha & Ashis!'
      };

      const entries = loadRsvps();
      entries.unshift(newEntry);
      saveRsvps(entries);
      renderBlessings();

      rsvpForm.reset();
      countInput.value = '2';
      rsvpForm.querySelectorAll('input[name="days"]').forEach((c) => {
        c.checked = true;
      });

      formFeedback.textContent = `Thank you, ${name}! Your RSVP & blessing have been stamped on the wall.`;
      showToast('RSVP & Ashirwad stamped!');
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
})();
