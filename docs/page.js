const form = document.getElementById('lead'), msg = document.getElementById('msg'), rows = document.getElementById('rows');
// Stands for the real server. It answers after a moment and stores nothing.
let sendToServer = () => new Promise(done => setTimeout(() => done({ ok: true }), 600));
let busy = false;

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (busy) return;
  if (!form.checkValidity()) { msg.textContent = 'Please fill in all three fields.'; form.querySelector(':invalid').focus(); return; }
  busy = true;
  msg.textContent = 'Sending';
  const job = form.elements.job.value;
  let ok = false;
  try { ok = (await sendToServer()).ok; } catch { /* no connection: handled like a refusal */ } finally { busy = false; }
  if (!ok) { msg.textContent = 'That did not work. Please call us.'; return; }
  track.lead(job);
  form.reset();
  msg.textContent = 'Thank you. In this sample nobody calls back.';
});
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="tel:"]');
  if (link) track.call(link.dataset.place || 'page');
});

const show = x => {
  if (!x || !/^(lead_form_sent|phone_click)$/.test(x.event)) return;
  rows.querySelector('.none')?.remove();
  const tr = rows.insertRow(0);
  [new Date().toLocaleTimeString('en-GB'), x.event, `${x.lead_type || x.click_place}, id ${x.event_id.slice(0, 8)}`].forEach(t => { tr.insertCell().textContent = t; });
};
const push = dataLayer.push;
dataLayer.push = function (...items) { items.forEach(show); return push.apply(dataLayer, items); };
