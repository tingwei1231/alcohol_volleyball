if (SHOW_GAME_CARDS) {
  document.querySelector('#closed-message').hidden = true;
  document.querySelector('#draw-controls').hidden = false;
  initDraw();
}

function initDraw() {
  const storageKey = `alcohol-volleyball:deck:v1:${location.pathname}`;
  const total = GAME_CARDS.length;
  const card = document.querySelector('#draw-card');
  const remaining = document.querySelector('#remaining');
  const status = document.querySelector('#draw-status');
  const storageMessage = document.querySelector('#storage-message');
  const drawButton = document.querySelector('#draw-button');
  const resetButton = document.querySelector('#reset-button');
  let animation;
  let state = readState() ?? freshDeck();
  render();

  function freshDeck() {
    return { pool: GAME_CARDS.map((_, index) => index), last: null, size: total };
  }

  function readState() {
    let raw;
    try {
      raw = localStorage.getItem(storageKey);
    } catch {
      storageMessage.hidden = false;
      return null;
    }
    try {
      const saved = JSON.parse(raw);
      const savedSize = saved?.size ?? 15;
      const validIndex = index => Number.isInteger(index) && index >= 0 && index < savedSize;
      if (Array.isArray(saved?.pool) &&
          Number.isInteger(savedSize) && savedSize > 0 && savedSize <= total &&
          saved.pool.every(validIndex) &&
          new Set(saved.pool).size === saved.pool.length &&
          (saved.last === null
            ? saved.pool.length === savedSize
            : validIndex(saved.last) && !saved.pool.includes(saved.last))) {
        const newCards = Array.from({ length: total - savedSize }, (_, index) => savedSize + index);
        return { pool: [...saved.pool, ...newCards], last: saved.last, size: total };
      }
    } catch {
      // 舊資料損毀時從新牌庫開始。
    }
    return null;
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageMessage.hidden = true;
    } catch {
      storageMessage.hidden = false;
    }
  }

  function cardBack() {
    const panel = document.createElement('div');
    panel.className = 'panel';
    const back = document.createElement('div');
    back.className = 'card-back';
    back.textContent = '酒精排球';
    panel.append(back);
    return panel;
  }

  function render() {
    remaining.textContent = `剩餘 ${state.pool.length} / ${total} 張`;
    card.replaceChildren(state.last === null ? cardBack() : createCard(state.last));
    status.textContent = state.last === null
      ? remaining.textContent
      : `${GAME_CARDS[state.last].join('。')} ${remaining.textContent}`;
  }

  drawButton.addEventListener('click', () => {
    if (animation) return;
    if (storageMessage.hidden) state = readState() ?? state;
    if (!state.pool.length) state = freshDeck();
    const position = Math.floor(Math.random() * state.pool.length);
    [state.last] = state.pool.splice(position, 1);
    saveState();
    render();

    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !card.animate) return;
    const front = card.firstElementChild;
    front.classList.add('flip-front');
    const back = cardBack();
    back.classList.add('flip-back');
    back.setAttribute('aria-hidden', 'true');
    card.append(back);
    animation = card.animate(
      [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }],
      { duration: 520, easing: 'ease-in-out' }
    );
    animation.onfinish = () => {
      back.remove();
      front.classList.remove('flip-front');
      animation = null;
    };
  });

  resetButton.addEventListener('click', () => {
    if (!confirm('確定要重新洗牌？目前牌面和剩餘牌庫都會重置。')) return;
    animation?.cancel();
    animation = null;
    state = freshDeck();
    saveState();
    render();
  });

  window.addEventListener('storage', event => {
    if (event.key !== storageKey) return;
    animation?.cancel();
    animation = null;
    state = readState() ?? freshDeck();
    render();
  });
}
