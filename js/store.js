'use strict';

const $ = (id) => document.getElementById(id);
const box = $('box'),
  panel = $('panel'),
  grid = $('grid');
const rupees = (n) => '₹' + n.toLocaleString('en-IN');
const title = (i) => items[i][0];
const file = (i) => 'images/' + items[i][2] + (i === 14 ? '.jpg' : '.webp');
const price = (i, q = 1) => (i === 4 ? 'Price on request' : rupees(items[i][1] * q));
const unit = (i) =>
  price(i) +
  (i === 15 ? ' each' : i === 16 ? ' with stand' : [6, 7, 8].includes(i) ? ' per pair' : '');
const whatsapp = (msg) => 'https://wa.me/919751243796?text=' + encodeURIComponent(msg);
const note = (i) =>
  i === 15
    ? 'AI illustration'
    : i === 17
      ? 'Reference · @vandyartworld'
      : i === 16
        ? 'Stand included'
        : [21, 23].includes(i)
          ? 'Name included'
          : '';
const label = (k) => k + 1 + ' · ' + styles[k];
const named = (i) => [21, 23].includes(i);
let bag = [];
try {
  const previous = JSON.parse(localStorage.getItem('dearBag') || '[]');
  if (Array.isArray(previous))
    bag = previous.filter(
      (x) =>
        x &&
        Number.isInteger(x.i) &&
        items[x.i] &&
        typeof x.details === 'string' &&
        Number.isInteger(x.qty) &&
        x.qty >= 1 &&
        x.qty <= 100,
    );
} catch {}
function save() {
  try {
    localStorage.setItem('dearBag', JSON.stringify(bag));
  } catch {}
  $('count').textContent = bag.reduce((sum, x) => sum + x.qty, 0);
}
save();
function subtotal() {
  const known = bag.filter((x) => x.i !== 4);
  if (!known.length) return '';
  return (
    (known.length === bag.length ? 'Subtotal' : 'Subtotal excluding custom designs') +
    ' · ' +
    rupees(known.reduce((s, x) => s + items[x.i][1] * x.qty, 0))
  );
}
function enquiryLine(x) {
  return title(x.i) + ' × ' + x.qty + ' · ' + price(x.i, x.qty) + ' — ' + x.details;
}
function openPanel(heading, content) {
  panel.innerHTML = `<h3 id="dialogTitle" tabindex="-1">${heading}</h3>${content}`;
  if (!box.open) box.showModal();
  $('dialogTitle').focus();
  box.scrollTop = 0;
}
function render(group) {
  const list = collection.filter(
    (i) =>
      group === 'All' ||
      group === items[i][4] ||
      (group === 'Under ₹100' && items[i][1] < 100) ||
      (group === 'Keychains' && i === 15) ||
      (group === 'Frames' && i === 16) ||
      (group === 'Pairs' && [6, 7, 8].includes(i)),
  );
  $('resultCount').textContent = list.length + (list.length === 1 ? ' design' : ' designs');
  if (!document.querySelector('.filters button'))
    document.querySelector('.filters').innerHTML = filters
      .map((g) => `<button aria-pressed="${g === group}" onclick="render('${g}')">${g}</button>`)
      .join('');
  document
    .querySelectorAll('.filters button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === group)));
  grid.innerHTML = list
    .map((i) => {
      const question =
        i === 15
          ? 'Could you help me choose a design?'
          : i >= 19
            ? 'Can you check availability for my phone model?'
            : 'Could you please share more details?';
      const link = whatsapp(
        `Hi DEAR Resin! I’m interested in ${title(i)} (${unit(i)}). ${question}`,
      );
      return `<div class="card">
 <button class="photo item${i}" aria-label="View ${title(i)}" onclick="enlarge(${i})"><img loading="eager" decoding="async" src="${file(i)}" alt="${title(i)}">${note(i) ? '<span>' + note(i) + '</span>' : ''}</button>
 <h3>${title(i)}</h3><p>${items[i][3]}</p>
 ${i === 20 ? '<button class="upgrade" onclick="enlarge(21)">See the gold name case for ₹100 more</button>' : ''}
 <strong class="price">${unit(i)}</strong>
 <button class="add" onclick="edit(${i})">${i === 15 ? 'Choose a design' : i >= 19 ? 'Choose phone model' : items[i][5] ? 'Personalise' : 'Add to bag'}</button>
 <a class="ask" data-item="${i}" target="_blank" rel="noopener" href="${link}"><svg width="18" height="18" aria-hidden="true"><use href="#wa"/></svg>Ask on WhatsApp</a></div>`;
    })
    .join('');
}
render('All');
function enlarge(i) {
  openPanel(
    title(i),
    `<div class="resin-preview"><img src="${file(i)}" alt="${title(i)}"></div><p>${note(i)}</p><strong class="price">${unit(i)}</strong><p>${items[i][3]}</p><button class="cta" onclick="edit(${i})">${i === 15 ? 'Choose a design' : 'Select this piece'}</button>`,
  );
}
function pairPrice(k) {
  const [, a, b] = bundles[k];
  return rupees(items[a][1] + items[b][1]);
}
$('pairs').innerHTML = bundles
  .map(
    ([name, a, b, desc], k) =>
      `<div class="pair"><div class="duo"><img src="${file(a)}" alt="${title(a)}"><img src="${file(b)}" alt="${title(b)}" class="item${b}"></div><h3>${name}</h3><p>${desc}</p><div><span>${price(a)} + ${price(b)}</span><b>${pairPrice(k)}</b></div><button class="cta" onclick="edit(${b},-1,${k})">Choose this pair</button></div>`,
  )
  .join('');

function choices() {
  return `<fieldset><legend>Choose one design per keychain</legend><div class="variants">${styles.map((s, k) => `<label><input required type="radio" name="variant" value="${k}"><span style="background-position:${[5.1, 27.2, 50, 72.8, 94.9][k]}% center"></span>${k + 1}</label>`).join('')}</div><div id="chosen">Select a picture to see its name.</div><div class="illustration">AI illustration · Add different designs separately.</div></fieldset>`;
}
function edit(i, k = -1, pair = -1) {
  const old = bag[k],
    combo = bundles[pair],
    a = combo?.[1];
  let field =
    i === 4 ? 'Describe your idea' : i >= 19 ? 'Phone brand and exact model' : items[i][5];
  openPanel(
    combo ? combo[0] : title(i),
    `<strong class="price">${combo ? pairPrice(pair) + ' per set' : unit(i)}</strong>
 ${combo ? `<p>${title(a)} (${price(a)}) + ${title(i)} (${price(i)})</p>` : i !== 4 && i !== 15 ? `<img class="thumb" src="${file(i)}" alt="${title(i)}">` : ''}
 <form id="design">
 ${i === 15 ? choices() : ''}
 ${field ? `<label>${field}<input required name="primary" maxlength="${i === 4 ? 120 : 60}" pattern=".*\\S.*" ${i >= 19 ? 'placeholder="e.g. Samsung Galaxy S23"' : ''}></label>` : ''}
 ${named(i) ? '<label>Name or initials in gold<input required name="lettering" maxlength="24" pattern=".*\\S.*"></label>' : ''}
 ${i === 4 ? '' : `<label>Special requests (optional)<textarea name="notes" rows="2" maxlength="120"></textarea></label>`}
 <label>${combo ? 'Number of sets' : 'Quantity'}<input type="number" min="1" max="100" required name="qty" value="1"></label>
 <p role="alert" id="error"></p><button class="cta" id="submitItem"></button></form>`,
  );
  const form = $('design'),
    f = form.elements;
  const update = () => {
    const q = Number(f.qty.value),
      value = combo ? items[a][1] + items[i][1] : items[i][1];
    $('submitItem').textContent =
      (k >= 0 ? 'Save changes' : combo ? 'Add both to bag' : 'Add to bag') +
      (value && q > 0 && q <= 100 ? ' · ' + rupees(value * q) : '');
    if (i === 15 && f.variant.value !== '') $('chosen').textContent = label(+f.variant.value);
  };
  if (old) {
    f.qty.value = old.qty;
    if (f.primary) f.primary.value = old.primary ?? (items[i][5] || i === 4 ? old.details : '');
    if (f.notes) f.notes.value = old.notes ?? (items[i][5] ? '' : old.details);
    if (f.lettering) f.lettering.value = old.lettering || '';
    if (i === 15) f.variant.value = old.variant ?? '';
  }
  form.oninput = update;
  update();
  form.onsubmit = (e) => {
    e.preventDefault();
    const primary = f.primary?.value.trim() || '',
      lettering = f.lettering?.value.trim() || '',
      notes = f.notes?.value.trim() || '',
      variant = f.variant?.value ?? '',
      qty = Number(f.qty.value);
    const details =
      [
        i === 15 ? 'Design ' + label(+variant) : '',
        primary,
        lettering ? 'Gold name: ' + lettering : '',
        notes,
      ]
        .filter(Boolean)
        .join(' · ') || 'As shown';
    if (details.length > 120) {
      $('error').textContent =
        'Please shorten your details by ' + (details.length - 120) + ' characters.';
      return;
    }
    if (k < 0 && bag.length + (combo ? 2 : 1) > 50) {
      $('error').textContent = 'Please review your bag first. It holds 50 selections.';
      return;
    }
    const entry = { i, qty, details, primary, lettering, variant, notes };
    if (k >= 0) bag[k] = entry;
    else {
      if (combo)
        bag.push({
          i: a,
          qty,
          primary: a === 11 ? primary : '',
          notes,
          details: a === 11 ? details : notes || 'Stand included',
        });
      bag.push(entry);
    }
    save();
    showBag();
  };
}
function removeLine(k) {
  bag.splice(k, 1);
  if (!bag.length) askRewards = false;
  save();
  showBag();
}
function showBag() {
  openPanel(
    'Your bag',
    bag
      .map(
        (x, k) =>
          `<hr><strong>${title(x.i)} × ${x.qty}</strong><span class="price">${price(x.i, x.qty)}</span><p class="note"></p><button class="quiet" onclick="edit(${x.i},${k})">Edit</button> &nbsp; <button class="quiet" onclick="removeLine(${k})">Remove</button>`,
      )
      .join('') +
      (subtotal() ? '<hr><strong class="price">' + subtotal() + '</strong>' : '') +
      (bag.length
        ? rewardBag() +
          '<p>Confirm delivery charges, timing and the final amount on WhatsApp. No payment is taken here.</p><p>Your bag stays on this device until you share your enquiry.</p><button class="cta" onclick="quote(this)">Review enquiry</button>'
        : '<p>Your bag is empty.</p>') +
      '<p><a href="#shop" class="quiet" onclick="box.close()">Continue browsing</a></p>',
  );
  panel.querySelectorAll('.note').forEach((n, k) => (n.textContent = bag[k].details));
}
function review(ref = '') {
  const msg =
    'Hi DEAR Resin! Please confirm availability, delivery charges, timing and final total.\n' +
    (ref ? 'Reference ' + ref + '\n' : '') +
    bag
      .map(enquiryLine)
      .concat(subtotal() || [])
      .join('\n');
  openPanel(
    ref ? 'Request saved' : 'Review your enquiry',
    '<p class="summary"></p><a class="cta" target="_blank" rel="noopener">Open WhatsApp</a><p>Press send in WhatsApp when you’re ready.</p><button class="quiet" onclick="showBag()">Back to bag</button>',
  );
  panel.querySelector('p').textContent = msg;
  panel.querySelector('a').href = whatsapp(msg);
}
function quote() {
  review();
}
