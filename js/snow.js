(() => {
  const field = document.getElementById('snowfall');
  const control = document.getElementById('snow-switch');
  const santa = document.getElementById('santa');
  const greeting = document.getElementById('santa-greeting');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 700px)');
  const storageKey = 'dearResin.snow';
  let snow = true,
    wishTimer;
  try {
    snow = localStorage.getItem(storageKey) !== 'off';
  } catch {}

  // Seed once across the whole viewport. No animation loop or scroll handlers.
  function fill() {
    const count = compact.matches ? 46 : 96;
    const flakes = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('i');
      const crystal = i % 7 === 0;
      const soft = !crystal && i % 3 === 0;
      const size = crystal
        ? 11 + Math.random() * 11
        : soft
          ? 4 + Math.random() * 6
          : 1.5 + Math.random() * 2.5;
      const time = (crystal ? 11 : 14) + Math.random() * 10;
      const x = (i + Math.random()) / count;
      const edge = x < 0.13 || x > 0.87;
      const alpha = (crystal ? 0.48 : 0.34) + Math.random() * 0.27 + (edge ? 0.13 : 0);
      dot.className = crystal ? 'frost' : soft ? 'soft' : 'grain';
      dot.style.setProperty('--diameter', size.toFixed(1) + 'px');
      dot.style.setProperty('--start', (100 * x).toFixed(2) + '%');
      dot.style.setProperty('--time', time.toFixed(2) + 's');
      dot.style.setProperty(
        '--delay',
        (-time * ((i * 0.618034 + Math.random() * 0.06) % 1)).toFixed(2) + 's',
      );
      dot.style.setProperty(
        '--sway',
        ((Math.random() - 0.5) * (compact.matches ? 65 : 125)).toFixed(1) + 'px',
      );
      dot.style.setProperty('--alpha', alpha.toFixed(2));
      flakes.append(dot);
    }
    field.replaceChildren(flakes);
  }

  function display() {
    const enabled = snow && !motion.matches;
    document.body.classList.toggle('snow-on', enabled);
    control.hidden = motion.matches;
    control.setAttribute('aria-checked', String(enabled));
    control.title = enabled ? 'Turn off snow' : 'Turn on snow';
    field.hidden = !enabled;
    if (enabled) fill();
    else field.replaceChildren();
  }
  control.addEventListener('click', () => {
    snow = !snow;
    try {
      localStorage.setItem(storageKey, snow ? 'on' : 'off');
    } catch {}
    display();
  });
  document.addEventListener('visibilitychange', () =>
    field.classList.toggle('rest', document.hidden),
  );
  motion.addEventListener?.('change', display);
  compact.addEventListener?.('change', display);
  santa.addEventListener('click', () => {
    clearTimeout(wishTimer);
    santa.classList.add('happy');
    greeting.textContent = 'Merry Christmas!';
    wishTimer = setTimeout(() => {
      greeting.textContent = '';
      santa.classList.remove('happy');
    }, 2600);
  });
  santa.addEventListener('animationend', () => santa.classList.remove('happy'));
  display();
})();
