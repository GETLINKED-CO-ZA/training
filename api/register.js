import { emailHTML } from './_email.js';
import { esc } from './_content.js';
import agents from './_agents.js';

const E = process.env;
const hits = new Map(); // best-effort spam limit
const looks = new Map();
async function brevo(mail) {
  const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST',
    headers: { 'api-key': E.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: { name: 'GET LINK', email: E.BREVO_SENDER_EMAIL }, ...mail }) });
  if (!r.ok) throw Error(await r.text());
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {}, text = (v) => String(v ?? '').trim().slice(0, 120);
  if (b.website) return res.json({ ok: true }); // spam trap
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0];
  if (b.lookup) { // greeting while the form is filled in
    const seen = (looks.get(ip) || []).filter((t) => Date.now() - t < 3600000);
    if (seen.length >= 20) return res.json({});
    looks.set(ip, [...seen, Date.now()]);
    return res.json({ name: agents.get(text(b.email).toLowerCase()) });
  }
  const recent = (hits.get(ip) || []).filter((t) => Date.now() - t < 3600000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many tries. Please try again later.' });
  hits.set(ip, [...recent, Date.now()]);
  const name = text(b.name), email = text(b.email), phone = text(b.phone);
  if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please add your name, email and cellphone number.' });
  const coming = b.coming === 'yes';
  const first = (name.split(/\s+/)[0].match(/^[\p{L}\p{M}'’-]{1,30}/u) || ['there'])[0];
  const site = E.PUBLIC_SITE_URL || `https://${E.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host}`;
  const p = (t) => `<p style="margin:0 0 16px">${t}</p>`;
  const link = (url, label) => p(`<a href="${url}" style="color:#7b1c1c;font-weight:bold">${label}</a>`);
  const content = p(`Hello ${esc(first)},`)
    + (coming ? p('Your seat is confirmed for the LINK Sales Agent Training on <b>Thursday, 7 January 2027</b>. It is 3 hours, hands-on, and we are looking forward to seeing you there!')
        + p('Come ready with one industry and one area you would love to sell in.')
      : p('Thank you for letting us know that you cannot make it on 7 January. We will be in touch about another opportunity.'))
    + p('Explore more from LINK:') + link('https://flam.getlinked.co.za', 'LINK F.L.A.M')
    + link('https://www.getlinked.co.za/the-linkage-magazine', 'The Linkage Magazine')
    + link('https://www.facebook.com/p/Get-Linked-61576774641169/', 'Follow us on Facebook');
  try {
    await brevo({ to: [{ email }], subject: coming ? 'See you on 7 January | GET LINK' : 'We got your reply | GET LINK',
      htmlContent: emailHTML(coming ? 'Your seat is saved' : 'We will miss you', content, site) });
  } catch (e) { console.error(e); return res.status(500).json({ error: 'We could not send your confirmation. Please try again.' }); }
  const rows = [['Status', agents.has(email.toLowerCase()) ? 'Registered agent' : 'Potential Agent'], ['Name', name], ['Email', email], ['Cellphone', phone], ['Agent Code', text(b.code)], ['Attending', coming ? 'Yes' : 'No'], ['Industry', text(b.industry)], ['Area', text(b.area)]];
  try {
    await brevo({ to: [{ email: E.NOTIFY_EMAIL || 'founder@getlinked.co.za' }], replyTo: { email }, subject: `${agents.has(email.toLowerCase()) ? '' : 'Potential Agent | '}Training ${coming ? 'YES' : 'NO'}: ${name}`,
      htmlContent: emailHTML('Training reply', rows.map(([k, v]) => p(`<b>${k}:</b> ${esc(v || '-')}`)).join(''), site) });
  } catch (e) { console.error(e); }
  res.json({ ok: true });
}
