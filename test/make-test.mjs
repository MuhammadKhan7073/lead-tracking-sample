// Writes a copy of the page that tests itself in a real browser: node test/make-test.mjs <folder>
import { cp, readFile, writeFile } from 'node:fs/promises';
const out = process.argv[2];
await cp(new URL('../docs/', import.meta.url), out, { recursive: true });
const run = `<script>(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),f=document.getElementById('lead'),b=f.querySelector('button'),n=e=>dataLayer.filter(x=>x.event===e).length,R=[];
const ok=(t,c)=>R.push((c?'PASS ':'FAIL ')+t);document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
ok('opening the page is no lead',dataLayer.length===0);b.click();await w(800);ok('empty form is no lead',n('lead_form_sent')===0);
f.elements.name.value='Secret Name';f.elements.phone.value='2025550100';f.elements.job.value='leak';b.click();b.click();b.click();await w(900);
ok('three presses are one lead',n('lead_form_sent')===1);const a=document.querySelectorAll('a[href^="tel:"]');a[0].click();a[0].click();a[1].click();ok('three taps are one call',n('phone_click')===1);
ok('a tap 31 seconds later counts',track.call('test',Date.now()+31000));ok('no name or phone number in the data',!/Secret|2025550100/.test(JSON.stringify(dataLayer)));
const before=n('lead_form_sent'),fill=()=>{f.elements.name.value='A';f.elements.phone.value='1';f.elements.job.value='leak'};const real=sendToServer;sendToServer=()=>Promise.reject(new Error('offline'));fill();b.click();await w(100);ok('a failed send is no lead',n('lead_form_sent')===before);sendToServer=real;b.click();await w(900);ok('the form works again after a failed send',n('lead_form_sent')===before+1);
ok('ids differ',new Set(dataLayer.map(x=>x.event_id)).size===dataLayer.length);document.title='done';document.body.insertAdjacentHTML('beforeend','<pre id="result">'+R.join('\\n')+'</pre>')})()</script>`;
await writeFile(out + '/index.html', (await readFile(out + '/index.html', 'utf8')).replace('</body>', run + '</body>'));
