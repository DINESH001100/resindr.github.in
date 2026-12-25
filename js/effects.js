/* Reflect light on product views without taking control of swipes or clicks. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const surface = '.photo, .showcase';
  const splash = document.createElement('div');
  splash.className = 'resin-splash';
  splash.setAttribute('aria-hidden', 'true');
  let activePhoto = null,
    frame = 0,
    point = null,
    press = null;

  function releasePhoto() {
    cancelAnimationFrame(frame);
    frame = 0;
    activePhoto?.classList.remove('lit');
    activePhoto = null;
  }
  function illuminate(photo, event) {
    if (activePhoto !== photo) {
      releasePhoto();
      activePhoto = photo;
    }
    point = { x: event.clientX, y: event.clientY };
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = photo.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      photo.style.setProperty('--shine-x', (100 * (point.x - rect.left)) / rect.width + '%');
      photo.style.setProperty('--shine-y', (100 * (point.y - rect.top)) / rect.height + '%');
      photo.classList.add('lit');
    });
  }

  function ripple(x, y, santa = false) {
    if (reduced.matches || document.hidden) return;
    // Native dialogs are in the top layer. Keep the decoration outside the form.
    const host = box.open ? box : document.body;
    if (splash.parentElement !== host) {
      splash.replaceChildren();
      host.append(splash);
    }
    while (splash.childElementCount >= 3) splash.firstElementChild.remove();
    const drop = document.createElement('span');
    const snow = document.body.classList.contains('snow-on');
    drop.className = 'drop-impact' + (snow ? ' snow-burst' : '');
    drop.style.setProperty('--x', x + 'px');
    drop.style.setProperty('--y', y + 'px');
    const phase = Math.random() * Math.PI * 2;
    const flecks = snow
      ? [
          'crystal',
          'powder',
          'spark',
          'crystal',
          'powder',
          'crystal',
          'powder',
          'spark',
          'crystal',
          'powder',
          'crystal',
          'powder',
        ]
      : ['spark', 'foil', 'bead', 'spark', 'foil', 'bead', 'foil', 'spark', 'foil'];
    flecks.forEach((kind, index) => {
      const fleck = document.createElement('i');
      fleck.className = kind;
      const angle = phase + (index * 2 * Math.PI) / flecks.length;
      const distance = (kind === 'bead' ? 26 : 44) + Math.random() * 24 + (snow && santa ? 35 : 0);
      const size =
        kind === 'crystal'
          ? 16 + Math.random() * 7
          : kind === 'spark'
            ? 14
            : kind === 'bead'
              ? 8
              : 4;
      fleck.style.setProperty('--size', size + Math.random() * 4 + 'px');
      fleck.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      fleck.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
      fleck.style.setProperty(
        '--spin',
        (Math.random() - 0.5) * (kind === 'spark' ? 56 : 280) + 'deg',
      );
      fleck.style.setProperty('--lag', Math.random() * 70 + 'ms');
      drop.append(fleck);
    });
    splash.append(drop);
    setTimeout(() => {
      drop.remove();
      if (!splash.childElementCount) splash.remove();
    }, 960);
  }

  const passive = { passive: true, capture: true };
  document.addEventListener(
    'pointerdown',
    (event) => {
      press = null;
      if (
        reduced.matches ||
        !event.isPrimary ||
        event.button !== 0 ||
        event.target.closest('input,textarea,select,[contenteditable],label')
      )
        return;
      press = { id: event.pointerId, x: event.clientX, y: event.clientY, start: event.timeStamp };
      const photo = event.target.closest(surface);
      if (photo) illuminate(photo, event);
    },
    passive,
  );
  document.addEventListener(
    'pointermove',
    (event) => {
      if (reduced.matches || !event.isPrimary) return;
      if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10) press = null;
      if (event.pointerType === 'touch' && !press) return;
      const photo = event.target.closest(surface);
      if (photo) illuminate(photo, event);
      else if (activePhoto) releasePhoto();
    },
    passive,
  );
  document.addEventListener(
    'pointerout',
    (event) => {
      if (activePhoto && !activePhoto.contains(event.relatedTarget)) releasePhoto();
    },
    passive,
  );
  document.addEventListener(
    'pointerup',
    (event) => {
      const tap = press;
      press = null;
      if (event.pointerType !== 'mouse') releasePhoto();
      if (
        !tap ||
        tap.id !== event.pointerId ||
        event.timeStamp - tap.start > 600 ||
        Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 10
      )
        return;
      const { clientX, clientY } = event;
      const santa = !!event.target.closest('#santa');
      // Let the action open or close its own dialog before choosing a paint layer.
      requestAnimationFrame(() => ripple(clientX, clientY, santa));
    },
    passive,
  );
  function reset() {
    press = null;
    releasePhoto();
    splash.replaceChildren();
    splash.remove();
  }
  document.addEventListener('pointercancel', reset, passive);
  window.addEventListener('blur', reset);
  reduced.addEventListener?.('change', reset);
})();
