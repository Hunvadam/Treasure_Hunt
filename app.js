(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────────────────────────
  let activeSlotIndex = null;
  let currentPin = '';
  let unlockedCount = 0;

  // ── DOM refs ───────────────────────────────────────────────────────────────
  const grid          = document.getElementById('slot-grid');
  const overlay       = document.getElementById('modal-overlay');
  const modalSlotNum  = document.getElementById('modal-slot-number');
  const pinDots       = Array.from({ length: 4 }, (_, i) => document.getElementById('pin-dot-' + i));
  const modalClose    = document.getElementById('modal-close');
  const keyBack       = document.getElementById('key-back');
  const keyEnter      = document.getElementById('key-enter');
  const unlockedEl    = document.getElementById('unlocked-count');
  const totalEl       = document.getElementById('total-count');
  const titleEl       = document.getElementById('game-title');
  const riddleEl      = document.getElementById('riddle-text');

  // ── Boot ───────────────────────────────────────────────────────────────────
  function init() {
    if (typeof HUNT_CONFIG === 'undefined') {
      document.body.innerHTML = '<p style="color:#e05555;padding:40px;font-size:1.2rem;">Error: config.js not loaded. Make sure config.js is in the same folder as index.html.</p>';
      return;
    }

    titleEl.textContent = HUNT_CONFIG.title || 'Treasure Hunt';
    riddleEl.textContent = HUNT_CONFIG.riddle || '';
    totalEl.textContent  = HUNT_CONFIG.slots.length;

    HUNT_CONFIG.slots.forEach((slot, i) => {
      grid.appendChild(buildCard(i));
    });

    bindKeypad();
    bindModal();
    bindKeyboard();
  }

  // ── Card builder ───────────────────────────────────────────────────────────
  function buildCard(index) {
    const card = document.createElement('div');
    card.className = 'slot-card';
    card.dataset.index = index;
    card.innerHTML = `
      <div class="slot-card-inner">
        <div class="slot-front">
          <div class="slot-number">${index + 1}</div>
          <div class="slot-lock-icon">&#x1F512;</div>
          <div class="slot-hint">Tap to unlock</div>
        </div>
        <div class="slot-back">
          <div class="slot-back-label">Slot ${index + 1} &mdash; Unlocked</div>
          <div class="slot-qr-container" id="qr-${index}"></div>
          <div class="slot-scan-hint">Scan with your phone</div>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(index));
    return card;
  }

  function getCard(index) {
    return grid.querySelector(`.slot-card[data-index="${index}"]`);
  }

  // ── Modal open/close ───────────────────────────────────────────────────────
  function openModal(index) {
    if (getCard(index).classList.contains('revealed')) return;

    activeSlotIndex = index;
    currentPin = '';
    modalSlotNum.textContent = index + 1;
    updateDots();
    overlay.classList.add('active');
  }

  function closeModal() {
    overlay.classList.remove('active');
    activeSlotIndex = null;
    currentPin = '';
    updateDots();
  }

  function bindModal() {
    modalClose.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  // ── PIN dot display ────────────────────────────────────────────────────────
  function updateDots() {
    pinDots.forEach((dot, i) => {
      dot.classList.toggle('filled', i < currentPin.length);
    });
  }

  // ── Keypad binding ─────────────────────────────────────────────────────────
  function bindKeypad() {
    document.querySelectorAll('.key[data-digit]').forEach(btn => {
      btn.addEventListener('click', () => pressDigit(btn.dataset.digit));
    });
    keyBack.addEventListener('click', pressBack);
    keyEnter.addEventListener('click', pressEnter);
  }

  function pressDigit(digit) {
    if (currentPin.length < 4) {
      currentPin += digit;
      updateDots();
      if (currentPin.length === 4) {
        // Auto-confirm after brief visual pause
        setTimeout(pressEnter, 200);
      }
    }
  }

  function pressBack() {
    currentPin = currentPin.slice(0, -1);
    updateDots();
  }

  function pressEnter() {
    if (activeSlotIndex === null || currentPin.length < 4) return;

    const correct = HUNT_CONFIG.slots[activeSlotIndex].pin;
    if (currentPin === String(correct)) {
      handleCorrectPin(activeSlotIndex);
    } else {
      handleWrongPin(activeSlotIndex);
    }
  }

  // ── Correct PIN flow ───────────────────────────────────────────────────────
  function handleCorrectPin(index) {
    closeModal();

    const card = getCard(index);
    card.classList.add('unlocking');

    // After glow + lock animation, flip the card
    setTimeout(() => {
      generateQR(index);
      card.classList.remove('unlocking');
      card.classList.add('revealed');
      unlockedCount++;
      unlockedEl.textContent = unlockedCount;
    }, 700);
  }

  // ── Wrong PIN flow ─────────────────────────────────────────────────────────
  function handleWrongPin(index) {
    const card = getCard(index);
    card.classList.add('shake');
    card.addEventListener('animationend', () => card.classList.remove('shake'), { once: true });

    currentPin = '';
    updateDots();
  }

  // ── QR generation ─────────────────────────────────────────────────────────
  function generateQR(index) {
    const container = document.getElementById('qr-' + index);
    if (!container) return;

    const clue = HUNT_CONFIG.slots[index].clue;

    // Determine QR size to fit the card (max ~130px on small screens)
    const size = Math.min(130, container.offsetWidth || 130);

    function tryGenerate() {
      if (typeof QRCode !== 'undefined') {
        new QRCode(container, {
          text: clue,
          width: size,
          height: size,
          colorDark: '#ffffff',
          colorLight: '#0f2016',
          correctLevel: QRCode.CorrectLevel.M
        });
      } else {
        // Library not loaded yet — retry once after a short delay
        setTimeout(tryGenerate, 500);
      }
    }

    tryGenerate();
  }

  // ── Physical keyboard support ──────────────────────────────────────────────
  function bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (!overlay.classList.contains('active')) return;

      if (e.key >= '0' && e.key <= '9') {
        pressDigit(e.key);
      } else if (e.key === 'Backspace') {
        pressBack();
      } else if (e.key === 'Enter') {
        pressEnter();
      } else if (e.key === 'Escape') {
        closeModal();
      }
    });
  }

  // ── Start ──────────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
