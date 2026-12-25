'use strict';

const stampGoal = 3,
  stampFloor = 199,
  rewardMode = 'preview';
let sample = 1,
  askRewards = false;
const giftIcon = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v10h16V11M2 7h20v4H2zM12 7v14M12 7C8 7 5 7 5 4.5S10 1 12 7C14 1 19 2 19 4.5S16 7 12 7Z"/></svg>`;
function drawSample(pop = false) {
  const done = sample === stampGoal;
  const target = $('rstamps');
  target.style.setProperty('--slots', stampGoal + 1);
  target.innerHTML = Array.from({ length: stampGoal + 1 }, (_, i) => {
    const gift = i === stampGoal,
      filled = gift ? done : i < sample;
    const face = gift
      ? giftIcon
      : filled
        ? '<svg viewBox="-33 -33 66 66"><use href="#bloom"/></svg>'
        : i + 1;
    return (
      (i ? '<span class="rdot">·</span>' : '') +
      `<span class="rstamp ${gift ? 'gift' : ''} ${filled ? 'earned' : ''} ${pop && filled && (gift || i === sample - 1) ? 'rpop' : ''}">${face}</span>`
    );
  }).join('');
  $('rnumber').textContent = done ? 'Card complete' : sample + ' of ' + stampGoal + ' stamps';
  $('rprogress').textContent = done
    ? 'Sample complete · Demo only'
    : `Demo only · ${sample}/${stampGoal} stamps`;
  $('rtry').textContent = done ? 'Reset demo ↺' : 'Try a stamp ＋';
}
$('rtry').onclick = () => {
  sample = sample === stampGoal ? 0 : sample + 1;
  drawSample(true);
};
drawSample();
function rewardState() {
  if (rewardMode !== 'live') return rewardMode;
  const now = Date.now();
  return now < Date.parse('2027-01-01T00:00:00+05:30')
    ? 'scheduled'
    : now < Date.parse('2028-01-01T00:00:00+05:30')
      ? 'active'
      : now < Date.parse('2028-02-01T00:00:00+05:30')
        ? 'claims'
        : 'ended';
}
function rewardDetails() {
  openPanel(
    'The Keepsake Club',
    `<div class="rinfo"><p><strong>Demo only</strong> · This proposal is closed for enrolment and redemption.</p><div class="rphoto"><img src="${file(10)}" alt="Black resin initial with silver flakes"><div><strong>Midnight Initial Keychain</strong><br>One letter of your choice after 3 stamps.</div></div>
 <p><strong>1 · Ask for a card</strong><br>From 1 Jan to 31 Dec 2027, ask us before paying. The first 25 customers to join get one numbered card each. We confirm availability and record your first stamp after payment.</p>
 <p><strong>2 · Collect 3 stamps</strong><br>One stamp per separate paid catalogue order of ₹199+ after discounts, including any applicable tax and excluding delivery. Listed pairs count towards the total. No split bills, carryover, custom quotes, bulk orders or combined promotions. Show your card number for each order.</p>
 <p><strong>3 · Choose your letter</strong><br>Tell us your initial before we pack your third qualifying order. We’ll include the keychain at no extra charge. If you miss that parcel, contact DEAR Resin on WhatsApp by 31 Jan 2028 for fulfilment at no extra charge. No further purchase required.</p>
 <details><summary>Card and refund rules</summary><p>Dates follow Indian time. One reward per card, no cash exchange, no new card after completion and no stamp for the reward. We verify card and bill numbers before redemption. We can restore lost cards only from verified records. A refund that brings a bill below ₹199 reverses its stamp. If you already received the gift, we’ll review the refund with you without automatic deductions.</p></details>
 <p>The sample card is for practice. Only DEAR Resin can confirm stamps against paid bills.</p>
 <a class="cta" target="_blank" rel="noopener" href="${whatsapp('Hi DEAR Resin! Could you tell me about the Keepsake Club and when I can collect stamps?')}">Ask on WhatsApp</a></div>`,
  );
}
function rewardBag() {
  const state = rewardState();
  const value = bag.reduce((s, x) => s + (items[x.i][1] || 0) * x.qty, 0);
  const check = state === 'active';
  const line =
    (state === 'preview'
      ? 'Preview only · '
      : state === 'scheduled'
        ? 'Starts 1 Jan 2027 · '
        : '') +
    (state === 'ended'
      ? 'This batch has closed.'
      : state === 'claims'
        ? 'Claim earned rewards by 31 Jan 2028.'
        : (value >= stampFloor
            ? 'This catalogue subtotal reaches the ' +
              rupees(stampFloor) +
              ' threshold for one stamp.'
            : 'One stamp per ' +
              rupees(stampFloor) +
              '+ qualifying order. This bag has ' +
              rupees(value) +
              ' in listed gifts.') +
          ' We check the final bill after discounts and payment. Delivery and custom quotes don’t count.');
  return `<div class="rbag"><strong style="color:#f4d6a4">✧ &nbsp; Keepsake Club</strong><p>${line}</p>${check ? `<label><input type="checkbox" ${askRewards ? 'checked' : ''} onchange="askRewards=this.checked">Ask about my stamp on WhatsApp</label>` : ''}<a class="quiet" href="#rewards" onclick="box.close()">See rewards</a></div>`;
}
