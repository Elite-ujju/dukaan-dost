/* Dukaan Dost demo. Plain JavaScript, no backend.
   Sections: data, helpers, gap report, website builder, posters, Google kit, Hindi report, wiring. */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var DEMO_PHONE = '0000000000'; // never a real person's number
  var DEMO_REVIEW = 'https://www.google.com/maps/search/?api=1&query=Jhunjhunu+Rajasthan';
  var KEY = 'dukaan-dost-v1';

  var SAMPLES = {
    gym: {
      name: 'Dost Fitness Gym', category: 'gym', tagline: 'Strong body, steady routine, friendly trainers',
      services: 'Monthly membership - 800\n3 month membership - 2100\nYearly membership - 7000\nPersonal training (month) - 3000\nCardio only (month) - 500\nOne day pass - 50',
      open: '05:30', close: '21:30', days: [1, 2, 3, 4, 5, 6], address: 'Station Road, Jhunjhunu, Rajasthan',
      offer: '3 months for 1,800 rupees', offerTill: '31 January',
      myReviews: 30, coReviews: 230, myRating: 4.4, coRating: 4.6, mySite: false, coSite: true, myInsta: false, coInsta: true,
      report: { enq: 18, enqPrev: 12, call: 9, callPrev: 7, rev: 6, revPrev: 2, rate: 4.4, ratePrev: 4.3 }
    },
    salon: {
      name: 'Dost Style Salon', category: 'salon', tagline: 'Neat haircuts, no long waiting',
      services: 'Haircut - 120\nBeard trim - 60\nHaircut and beard - 170\nHair colour - 400\nFacial - 500\nGroom package - 3500',
      open: '09:00', close: '20:30', days: [0, 1, 3, 4, 5, 6], address: 'Near Gandhi Chowk, Jhunjhunu, Rajasthan',
      offer: '20% off on hair colour', offerTill: '15 January',
      myReviews: 14, coReviews: 96, myRating: 4.2, coRating: 4.5, mySite: false, coSite: false, myInsta: true, coInsta: true,
      report: { enq: 23, enqPrev: 19, call: 11, callPrev: 12, rev: 4, revPrev: 3, rate: 4.2, ratePrev: 4.2 }
    },
    cafe: {
      name: 'Dost Corner Cafe', category: 'cafe', tagline: 'Hot chai, cold coffee and a table for your group',
      services: 'Masala chai - 20\nCold coffee - 80\nVeg grilled sandwich - 90\nMargherita pizza - 180\nPasta - 150\nBirthday table booking - 500',
      open: '10:00', close: '22:30', days: [0, 1, 2, 3, 4, 5, 6], address: 'College Road, Jhunjhunu, Rajasthan',
      offer: 'Buy 1 cold coffee, get 1 free', offerTill: '10 January',
      myReviews: 52, coReviews: 140, myRating: 4.3, coRating: 4.2, mySite: false, coSite: true, myInsta: true, coInsta: false,
      report: { enq: 31, enqPrev: 24, call: 6, callPrev: 8, rev: 9, revPrev: 5, rate: 4.3, ratePrev: 4.2 }
    }
  };

  var CATS = {
    gym: { label: 'Gym', google: 'Gym', cta: 'Ask about joining', hi: 'जिम' },
    salon: { label: 'Salon', google: 'Hair salon', cta: 'Book a visit', hi: 'सैलून' },
    cafe: { label: 'Cafe', google: 'Cafe', cta: 'Book a table', hi: 'कैफ़े' },
    coaching: { label: 'Coaching institute', google: 'Coaching center', cta: 'Ask about admission', hi: 'कोचिंग' },
    shop: { label: 'Shop', google: 'Store', cta: 'Ask on WhatsApp', hi: 'दुकान' },
    other: { label: 'Local business', google: 'the closest match in the Google list', cta: 'Ask on WhatsApp', hi: 'दुकान' }
  };

  var FESTIVALS = {
    none: { hi: 'खास ऑफर', en: 'Special offer', art: 'toran' },
    newyear: { hi: 'नया साल मुबारक', en: 'Happy New Year', art: 'burst' },
    sankranti: { hi: 'मकर संक्रांति की शुभकामनाएं', en: 'Happy Makar Sankranti', art: 'kites' },
    holi: { hi: 'होली की शुभकामनाएं', en: 'Happy Holi', art: 'colours' },
    teej: { hi: 'तीज की शुभकामनाएं', en: 'Happy Teej', art: 'toran' },
    rakhi: { hi: 'रक्षाबंधन की शुभकामनाएं', en: 'Happy Raksha Bandhan', art: 'toran' },
    diwali: { hi: 'शुभ दीपावली', en: 'Happy Diwali', art: 'diyas' }
  };

  var GOOGLE_STEPS = [
    'Claim the profile with the owner\'s own Google account',
    'Set the main category',
    'Match name, address and phone with the shop board',
    'Add opening hours and the weekly off day',
    'Paste the description and services',
    'Upload 10 real photos: front, inside, team, work',
    'Add the website and WhatsApp link',
    'Put the review QR poster on the counter',
    'Reply to every existing review'
  ];

  function blank() {
    return {
      demo: false, sample: '', name: '', category: 'shop', tagline: '', services: '', open: '10:00', close: '20:00', days: [1, 2, 3, 4, 5, 6],
      phone: '', address: '', review: '', offer: '', offerTill: '', myReviews: 0, coReviews: 0, myRating: 0, coRating: 0,
      mySite: false, coSite: false, myInsta: false, coInsta: false, pace: 8, festival: 'none', tone: 'teal', ticks: [],
      report: { enq: 0, enqPrev: 0, call: 0, callPrev: 0, rev: 0, revPrev: 0, rate: 0, ratePrev: 0 }
    };
  }
  function fromSample(id) {
    var s = Object.assign(blank(), JSON.parse(JSON.stringify(SAMPLES[id])));
    s.demo = true; s.sample = id; s.phone = DEMO_PHONE; s.review = DEMO_REVIEW;
    return s;
  }

  /* Accept only known keys and types: saved data and share links are untrusted input. */
  function clean(raw) {
    var out = blank();
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(out).forEach(function (k) {
      var v = raw[k], d = out[k];
      if (v === undefined || v === null) return;
      if (typeof d === 'string') out[k] = String(v).slice(0, 900);
      else if (typeof d === 'number') out[k] = num(v);
      else if (typeof d === 'boolean') out[k] = !!v;
      else if (Array.isArray(d)) { if (Array.isArray(v)) out[k] = v.map(Number).filter(function (n) { return n >= 0 && n < 20; }); }
      else Object.keys(d).forEach(function (q) { d[q] = num(v[q]); });
    });
    if (!CATS[out.category]) out.category = 'other';
    if (!FESTIVALS[out.festival]) out.festival = 'none';
    if (!SAMPLES[out.sample]) out.sample = '';
    if (!/^\d\d:\d\d$/.test(out.open)) out.open = '10:00';
    if (!/^\d\d:\d\d$/.test(out.close)) out.close = '20:00';
    out.myRating = Math.min(5, out.myRating); out.coRating = Math.min(5, out.coRating);
    out.pace = Math.min(30, Math.max(1, out.pace));
    return out;
  }

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function num(v) { v = Number(v); return isFinite(v) && v > 0 ? v : 0; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function shopName() { return S.name.trim() || 'Your shop'; }
  function slug() {
    var s = S.name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return s || 'your-shop';
  }
  function phoneDigits(p) {
    var d = String(p).replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    if (d.length === 11 && d[0] === '0') d = d.slice(1);
    return d;
  }
  function phoneOk(p) { return /^[6-9]\d{9}$/.test(phoneDigits(p)); }
  function waUrl(phone, text) {
    // Without a valid number WhatsApp opens its own contact chooser, so a demo never messages a stranger.
    return 'https://wa.me/' + (phoneOk(phone) ? '91' + phoneDigits(phone) : '') + '?text=' + encodeURIComponent(text);
  }
  function httpUrl(u) {
    try { var x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; }
  }
  function serviceList() {
    return S.services.split('\n').map(function (line) {
      line = line.trim();
      var m = line.match(/^(.*?)\s*(?:[-:=]|\u2013)\s*(?:rs\.?|\u20b9)?\s*([\d,]+)\s*(?:\/-)?$/i);
      return m && m[1] ? { n: m[1], p: '\u20b9' + Number(m[2].replace(/,/g, '')).toLocaleString('en-IN') } : { n: line, p: '' };
    }).filter(function (x) { return x.n; }).slice(0, 20);
  }
  function time12(t) {
    var p = t.split(':'), h = +p[0];
    return (h % 12 || 12) + (p[1] === '00' ? '' : ':' + p[1]) + (h < 12 ? ' am' : ' pm');
  }
  function daysText() {
    if (S.days.length === 7) return 'every day';
    if (!S.days.length) return 'no days selected';
    var off = DAYS.filter(function (d, i) { return S.days.indexOf(i) < 0; });
    return off.length < 3 ? 'closed on ' + off.join(' and ') : S.days.slice().sort().map(function (i) { return DAYS[i]; }).join(', ');
  }
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.className = 'on';
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = ''; }, 3200);
  }
  function copy(text, done) {
    function fallback() {
      var a = document.createElement('textarea'); a.value = text; a.style.position = 'fixed'; a.style.opacity = 0;
      document.body.appendChild(a); a.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* handled below */ }
      a.remove(); toast(ok ? done : 'Could not copy. Select the text and copy it by hand.');
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast(done); }, fallback); else fallback();
  }
  function save(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    toast('Downloaded ' + name);
  }
  function openUrl(u) { window.open(u, '_blank', 'noopener'); }
  function pack(o) {
    var s = ''; new TextEncoder().encode(JSON.stringify(o)).forEach(function (b) { s += String.fromCharCode(b); });
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unpack(t) {
    var s = atob(t.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(s, function (c) { return c.charCodeAt(0); })));
  }

  /* Shop timing in India time. Also handles shops that close after midnight.
     This function is copied as-is into the generated website. */
  function shopStatus(open, close, days, now) {
    var ist = new Date(now.getTime() + 330 * 60000), d = ist.getUTCDay(), m = ist.getUTCHours() * 60 + ist.getUTCMinutes();
    function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    var o = mins(open), c = mins(close), late = c <= o, has = function (x) { return days.indexOf((x + 7) % 7) >= 0; };
    if (has(d) && m >= o && (late || m < c)) return { open: true };
    if (late && has(d - 1) && m < c) return { open: true };
    for (var i = 0; i < 8; i++) if (has(d + i) && (i > 0 || m < o)) return { open: false, inDays: i, day: (d + i) % 7 };
    return { open: false, inDays: -1 };
  }

  /* ---------- Gap report ---------- */
  function score(rev, maxRev, rating, site, insta) {
    return Math.round((maxRev ? 40 * rev / maxRev : 0) + 20 * rating / 5 + (site ? 20 : 0) + (insta ? 20 : 0));
  }
  function bars(el, mine, theirs, max, fmt) {
    el.innerHTML = [[shopName(), mine, 'us'], ['Competitor', theirs, 'them']].map(function (r) {
      return '<div class="bar" title="' + esc(r[0]) + ': ' + fmt(r[1]) + '"><span>' + esc(r[0]) + '</span><div class="bar-track"><i class="' + r[2] +
        '" style="width:calc((100% - 56px) * ' + (max ? r[1] / max : 0) + ')"></i><b>' + fmt(r[1]) + '</b></div></div>';
    }).join('');
  }
  function gapFacts() {
    var max = Math.max(S.myReviews, S.coReviews), gap = S.coReviews - S.myReviews;
    return { max: max, gap: gap, weeks: Math.ceil(gap / S.pace), mine: score(S.myReviews, max, S.myRating, S.mySite, S.myInsta), theirs: score(S.coReviews, max, S.coRating, S.coSite, S.coInsta) };
  }
  function renderGap() {
    var g = gapFacts(), nf = function (n) { return n.toLocaleString('en-IN'); };
    $('gapTitle').textContent = !g.max ? 'Add review counts to see the gap' : g.gap > 0 ? 'You have ' + nf(S.myReviews) + ' reviews. Your competitor has ' + nf(S.coReviews) + '.' :
      g.gap < 0 ? 'You lead by ' + nf(-g.gap) + ' reviews. Keep it that way.' : 'You are level on reviews. The next few decide it.';
    $('gapLead').textContent = !g.max ? 'Fill in the last part of the form with numbers from both Google profiles.' :
      g.gap > 0 ? 'A customer who compares both shops on Google sees this first.' : 'Reviews are fine. Look at the other rows below for what is missing.';
    bars($('barsReviews'), S.myReviews, S.coReviews, g.max, nf);
    bars($('barsRating'), S.myRating, S.coRating, 5, function (n) { return n.toFixed(1); });
    $('scores').innerHTML = '<div class="s-us"><strong>' + g.mine + '</strong>' + esc(shopName()) + '</div><div class="s-them"><strong>' + g.theirs + '</strong>Competitor</div>';
    var yn = function (v, a, b) { return v ? '<td class="yes">\u2713 ' + a + '</td>' : '<td class="no">\u2715 ' + b + '</td>'; };
    $('checks').innerHTML = '<thead><tr><th>What customers find</th><th>' + esc(shopName()) + '</th><th>Competitor</th></tr></thead><tbody>' +
      '<tr><td>Website</td>' + yn(S.mySite, 'Yes', 'No') + yn(S.coSite, 'Yes', 'No') + '</tr>' +
      '<tr><td>Instagram</td>' + yn(S.myInsta, 'Active', 'Not active') + yn(S.coInsta, 'Active', 'Not active') + '</tr></tbody>';
    $('pace').value = S.pace; $('paceOut').textContent = S.pace;
    $('catchText').textContent = g.gap > 0 ? nf(g.gap) + ' reviews behind. At ' + S.pace + ' a week, that is about ' + g.weeks + (g.weeks === 1 ? ' week.' : ' weeks.') : 'Nothing to catch up on. ' + S.pace + ' a week adds ' + nf(S.pace * 52) + ' in a year.';
    var plan = [];
    plan.push(['Review QR on the counter', 'Every customer is asked at the right moment, while paying. One scan opens the review page.']);
    if (!S.mySite) plan.push(['A one page website', 'Prices, timings and directions in one link that works on any phone.']);
    plan.push(['WhatsApp enquiries', 'The message is already written, so a customer only has to press send.']);
    if (!S.myInsta) plan.push(['Ready posters for Instagram', 'An offer or festival poster takes a minute, so the page does not go quiet.']);
    plan.push(['Weekly Hindi report', 'The owner sees enquiries, calls and new reviews on WhatsApp. There is no dashboard to learn.']);
    $('plan').innerHTML = plan.map(function (p) { return '<li><b>' + p[0] + '</b>' + p[1] + '</li>'; }).join('');
  }
  function gapMessage() {
    var g = gapFacts(), L = ['*' + shopName() + '* \u0915\u0940 Google \u0930\u093f\u092a\u094b\u0930\u094d\u091f' + (S.demo ? ' (डेमो)' : ''), ''];
    L.push('आपके रिव्यू: ' + S.myReviews + ' | सामने वाले के: ' + S.coReviews);
    L.push('आपकी रेटिंग: ' + S.myRating.toFixed(1) + ' | सामने वाले की: ' + S.coRating.toFixed(1));
    L.push('वेबसाइट: ' + (S.mySite ? 'है' : 'नहीं है') + ' | सामने वाले की: ' + (S.coSite ? 'है' : 'नहीं है'));
    L.push('Online score: ' + g.mine + '/100 | सामने वाले का: ' + g.theirs + '/100');
    if (g.gap > 0) L.push('', 'हफ्ते में ' + S.pace + ' नए रिव्यू आएं तो यह फर्क करीब ' + g.weeks + ' हफ्ते में भर सकता है।');
    return L.join('\n');
  }

  /* ---------- Website builder: returns one complete HTML file ---------- */
  function buildSite() {
    var cat = CATS[S.category], list = serviceList(), review = httpUrl(S.review), real = phoneOk(S.phone);
    var data = { name: shopName(), open: S.open, close: S.close, days: S.days, phone: real ? '91' + phoneDigits(S.phone) : '' };
    var maps = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent((S.demo ? '' : shopName() + ', ') + S.address);
    var hello = 'Namaste ' + shopName() + ', I found you online and want to know more.';
    var css = ':root{--deep:#0b3b3c;--teal:#12595a;--amber:#f2a71b;--ink:#122b2b}*{box-sizing:border-box}html{scroll-behavior:smooth}' +
      'body{margin:0;font:400 18px/1.5 Mukta,system-ui,sans-serif;color:var(--ink);background:#fff}h1,h2{font-family:"Baloo 2",Mukta,system-ui,sans-serif;line-height:1.08;margin:0;overflow-wrap:anywhere}' +
      'h2{font-size:clamp(1.7rem,5vw,2.3rem);margin-bottom:14px}.w{width:min(980px,100% - 36px);margin:auto}section{padding:52px 0}' +
      '.board{background:var(--deep);color:#fff;padding:46px 0 44px}.board h1{font-size:clamp(2.7rem,10vw,5.6rem);font-weight:800;color:var(--amber);letter-spacing:-.02em}' +
      '.board .tag{font-size:clamp(1.15rem,3.4vw,1.5rem);max-width:30em;margin:10px 0 22px}.status{display:inline-block;background:#fff;color:var(--ink);padding:6px 14px;border-radius:5px;font-weight:700;margin-bottom:18px}' +
      '.status:before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;background:#a8322a;margin-right:9px}.status.on:before{background:#1c8a4c}' +
      '.awn{height:34px;background:radial-gradient(circle at 50% 0,var(--amber) 19.5px,transparent 20px) 0 14px/80px 20px repeat-x,radial-gradient(circle at 50% 0,#dcebe8 19.5px,transparent 20px) 40px 14px/80px 20px repeat-x,repeating-linear-gradient(90deg,var(--amber) 20px 60px,#dcebe8 60px 100px) -40px 0/80px 14px repeat-x}' +
      '.b{display:inline-block;padding:13px 22px;border-radius:7px;font:700 1.08rem/1.2 Mukta,system-ui,sans-serif;text-decoration:none;border:2px solid transparent;cursor:pointer;margin:0 8px 10px 0}' +
      '.wa{background:var(--amber);color:#2b1b00}.ol{border-color:currentColor;color:inherit;background:transparent}.dk{background:var(--deep);color:#fff}' +
      '.offer{background:var(--amber);color:#2b1b00;padding:26px 0}.offer p{margin:0}.offer strong{font:800 clamp(1.6rem,5vw,2.4rem)/1.1 "Baloo 2",Mukta,sans-serif;display:block}' +
      '.rates{list-style:none;margin:0;padding:0;columns:2;column-gap:56px}.rates li{display:flex;align-items:baseline;gap:8px;padding:9px 0;break-inside:avoid;font-size:1.15rem}.rates i{flex:1;border-bottom:2px dotted #9bb5b1;min-width:20px}.rates b{white-space:nowrap}' +
      '.book{background:#e3efec}.book form{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:640px}label{font-weight:500}input,select{display:block;width:100%;font:inherit;padding:11px;border:1px solid #7d9c98;border-radius:6px;background:#fff;min-height:48px;margin-top:3px}.full{grid-column:1/-1}' +
      '.visit{display:grid;grid-template-columns:1fr 1fr;gap:40px}table{border-collapse:collapse;width:100%}td{padding:6px 0;border-bottom:1px solid #d3e1de}td+td{text-align:right}.today td{font-weight:700}' +
      'footer{background:var(--deep);color:#cfe2df;padding:22px 0 24px;font-size:1rem}.demo{background:#122b2b;color:#fff;text-align:center;padding:6px 14px;font-size:.95rem}:focus-visible{outline:3px solid #f2a71b;outline-offset:2px}' +
      '.bar{display:none}@media(max-width:640px){section{padding:40px 0}.rates{columns:1}.visit,.book form{grid-template-columns:1fr}.bar{display:flex;position:sticky;bottom:0;background:#fff;border-top:1px solid #c5d8d4;padding:8px;gap:8px}.bar .b{flex:1;margin:0;text-align:center;padding:12px 8px}}' +
      '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}';
    var js = '(function(){var D=' + JSON.stringify(data).replace(/</g, '\\u003c') + ';var N=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];' +
      shopStatus.toString() +
      ';function t12(t){var p=t.split(":"),h=+p[0];return(h%12||12)+(p[1]==="00"?"":":"+p[1])+(h<12?" am":" pm")}' +
      'function tick(){var s=shopStatus(D.open,D.close,D.days,new Date()),e=document.getElementById("st");e.className="status"+(s.open?" on":"");' +
      'e.textContent=s.open?"Open now, till "+t12(D.close):s.inDays<0?"Closed now":"Closed now, opens "+(s.inDays===0?"today":s.inDays===1?"tomorrow":N[s.day])+" at "+t12(D.open)}tick();setInterval(tick,30000);' +
      'var td=new Date(Date.now()+198e5).getUTCDay(),r=document.querySelector("tr[data-d=\\""+td+"\\"]");if(r)r.className="today";' +
      'var f=document.getElementById("bk");f.onsubmit=function(e){e.preventDefault();var n=f.n.value.trim(),m="Namaste "+D.name+", "+(n?"my name is "+n+". ":"")+"I am interested in: "+f.s.value+". I can come: "+f.d.value+".";' +
      'window.open("https://wa.me/"+D.phone+"?text="+encodeURIComponent(m),"_blank","noopener")};' +
      'document.querySelectorAll("[data-demo]").forEach(function(a){a.onclick=function(e){e.preventDefault();a.textContent="Demo: add a real number"}})})();';
    var call = real ? 'href="tel:+91' + phoneDigits(S.phone) + '" target="_blank"' : 'href="#" data-demo="1"';
    var order = [1, 2, 3, 4, 5, 6, 0], full = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var opts = list.map(function (x) { return x.n + (x.p ? ' (' + x.p + ')' : ''); }).concat('Something else');
    return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(shopName()) + '</title>' +
      '<meta name="description" content="' + esc(S.tagline || shopName()) + '"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Mukta:wght@400;500;700&display=swap"><style>' + css + '</style></head><body>' +
      (S.demo ? '<div class="demo">Demo website. This shop, its prices and its offer are examples.</div>' : '') +
      '<header class="board"><div class="w"><span class="status" id="st" role="status"></span><h1>' + esc(shopName()) + '</h1><p class="tag">' + esc(S.tagline || cat.label + (S.address ? ' at ' + S.address : '')) + '</p>' +
      '<a class="b wa" target="_blank" rel="noopener" href="' + esc(waUrl(S.phone, hello)) + '">' + cat.cta + '</a><a class="b ol" ' + call + '>Call the shop</a></div></header><div class="awn"></div><main>' +
      (S.offer.trim() ? '<div class="offer" style="margin-top:26px"><div class="w"><strong>' + esc(S.offer) + '</strong><p>' + (S.offerTill.trim() ? 'Valid till ' + esc(S.offerTill) + '. ' : '') + 'Mention this offer on WhatsApp.</p></div></div>' : '') +
      (list.length ? '<section><div class="w"><h2>Rate list</h2><ul class="rates">' + list.map(function (x) { return '<li><span>' + esc(x.n) + '</span>' + (x.p ? '<i></i><b>' + x.p + '</b>' : '') + '</li>'; }).join('') + '</ul></div></section>' : '') +
      '<section class="book"><div class="w"><h2>' + cat.cta + '</h2><form id="bk"><label>Your name<input name="n" maxlength="40" autocomplete="name"></label><label>When can you come?<select name="d"><option>Today</option><option>Tomorrow</option><option>This week</option><option>Just asking</option></select></label>' +
      '<label class="full">What do you need?<select name="s">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label><div class="full"><button class="b dk">Send on WhatsApp</button></div></form></div></section>' +
      '<section><div class="w visit"><div><h2>Visit us</h2><p>' + (esc(S.address) || 'Address coming soon') + '</p>' + (S.address.trim() ? '<a class="b dk" target="_blank" rel="noopener" href="' + esc(maps) + '">Get directions</a>' : '') +
      (review ? '<a class="b ol" target="_blank" rel="noopener" href="' + esc(review) + '">Review us on Google</a>' : '') + '</div><div><h2>Timings</h2><table>' +
      order.map(function (i) { return '<tr data-d="' + i + '"><td>' + full[i] + '</td><td>' + (S.days.indexOf(i) >= 0 ? time12(S.open) + ' to ' + time12(S.close) : 'Closed') + '</td></tr>'; }).join('') + '</table></div></div></section></main>' +
      '<footer><div class="w">' + esc(shopName()) + (S.address ? ', ' + esc(S.address) : '') + '<br>Website by Dukaan Dost</div></footer>' +
      '<div class="bar"><a class="b wa" target="_blank" rel="noopener" href="' + esc(waUrl(S.phone, hello)) + '">WhatsApp</a><a class="b dk" ' + call + '>Call</a></div><script>' + js + '<\/script></body></html>';
  }
  function renderSite() {
    $('slug').textContent = 'dukaandost.in/' + slug();
    var html = buildSite();
    if (renderSite.last !== html) { renderSite.last = html; $('siteFrame').srcdoc = html; }
  }
  function shareLink() {
    var keep = {};
    ['demo', 'name', 'category', 'tagline', 'services', 'open', 'close', 'days', 'phone', 'address', 'review', 'offer', 'offerTill'].forEach(function (k) { keep[k] = S[k]; });
    return location.href.split('#')[0] + '#shop=' + pack(keep);
  }

  /* ---------- Posters (drawn on canvas so preview, download and print are identical) ---------- */
  var DISP = '"Baloo 2", Mukta, sans-serif', BODY = 'Mukta, sans-serif';
  function wrapText(c, text, max) {
    var lines = [], cur = '';
    text.split(/\s+/).forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (c.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  /* Draws text centred at x inside max width, shrinking until it fits maxLines. Returns the y below it. */
  function fit(c, text, x, y, max, size, maxLines, weight, fam, lead) {
    var lines;
    for (; size > 20; size -= 4) {
      c.font = weight + ' ' + size + 'px ' + fam; lines = wrapText(c, text, max);
      if (lines.length <= maxLines && lines.every(function (l) { return c.measureText(l).width <= max; })) break;
    }
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    lines.forEach(function (l, i) { c.fillText(l, x, y + size * .85 + i * size * lead); });
    return y + size * .85 + (lines.length - 1) * size * lead + size * .3;
  }
  function awning(c, w, y, h, a, b) {
    var n = 10, s = w / n;
    for (var i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * s, y, s + 1, h); c.beginPath(); c.arc(i * s + s / 2, y + h, s / 2, 0, Math.PI); c.fill(); }
  }
  function star(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath();
  }
  function demoTag(c, w, y) {
    if (!S.demo) return;
    c.fillStyle = '#122b2b'; c.fillRect(w - 190, y, 150, 50); c.fillStyle = '#fff'; c.font = '700 32px ' + BODY; c.textAlign = 'center'; c.fillText('Demo', w - 115, y + 36);
  }
  function drawQr() {
    var cv = $('qrCanvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height, url = httpUrl(S.review), ok = false, st = $('qrStatus');
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0b3b3c'; c.fillRect(0, 0, W, 400);
    c.fillStyle = '#f2a71b'; fit(c, shopName(), W / 2, 90, W - 160, 150, 2, '800', DISP, .95);
    awning(c, W, 400, 26, '#f2a71b', '#dcebe8');
    c.fillStyle = '#122b2b';
    var y = fit(c, 'हमें Google पर रिव्यू दें', W / 2, 520, W - 140, 104, 1, '800', DISP, 1);
    c.fillStyle = '#48615f'; fit(c, 'Scan with your phone camera. Tell us honestly how we did.', W / 2, y + 4, W - 160, 44, 1, '500', BODY, 1);
    var box = 700, bx = (W - box) / 2, by = 730;
    c.strokeStyle = '#0b3b3c'; c.lineWidth = 8; c.strokeRect(bx, by, box, box);
    if (!url) { st.textContent = 'Add the Google review link in the form to create the QR.'; }
    else if (typeof qrcode !== 'function') { st.textContent = 'The QR library did not load. Check the internet connection and reload.'; }
    else {
      try {
        var q = qrcode(0, 'M'); q.addData(url); q.make();
        var n = q.getModuleCount(), cell = Math.floor((box - 20) / (n + 6)), off = (box - cell * n) / 2;
        c.fillStyle = '#000';
        for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(Math.round(bx + off) + k * cell, Math.round(by + off) + r * cell, cell, cell);
        ok = true; st.textContent = S.demo ? 'QR is live. This demo opens a Google Maps page for Jhunjhunu.' : 'QR is ready. Scan it once before printing.';
      } catch (e) { st.textContent = 'This link is too long for a QR. Use the short link from Google.'; }
    }
    st.className = 'status-line' + (ok ? '' : ' bad');
    if (!ok) { c.fillStyle = '#48615f'; fit(c, 'QR appears here after you add a review link', W / 2, by + 290, box - 120, 52, 2, '500', BODY, 1.15); }
    ['qrDown', 'qrPrint', 'qrTest'].forEach(function (i) { $(i).disabled = !ok; $(i).style.opacity = ok ? 1 : .45; });
    if (S.myRating > 0) {
      var sy = 1525, r0 = 38, gapx = 92, x0 = W / 2 - 2 * gapx - 80;
      for (var s = 0; s < 5; s++) {
        var part = Math.max(0, Math.min(1, S.myRating - s)), x = x0 + s * gapx;
        c.fillStyle = '#d5e2df'; star(c, x, sy, r0); c.fill();
        c.save(); c.beginPath(); c.rect(x - r0, sy - r0, 2 * r0 * part, 2 * r0); c.clip(); c.fillStyle = '#f2a71b'; star(c, x, sy, r0); c.fill(); c.restore();
      }
      c.fillStyle = '#122b2b'; c.font = '800 80px ' + DISP; c.textAlign = 'left'; c.fillText(S.myRating.toFixed(1), x0 + 4 * gapx + 66, sy + 28);
      c.fillStyle = '#48615f'; fit(c, 'Our Google rating, from ' + S.myReviews + ' reviews', W / 2, 1580, W - 200, 42, 1, '500', BODY, 1);
    }
    c.fillStyle = '#0b3b3c'; c.fillRect(0, H - 84, W, 84);
    c.fillStyle = '#fff'; fit(c, S.address || 'Thank you for visiting', W / 2, H - 66, W - 120, 40, 1, '500', BODY, 1);
    demoTag(c, W, 24);
  }
  function festivalArt(c, W, kind, a, b) {
    var i, x, y;
    if (kind === 'kites') {
      [[170, 140, 95, -.25], [900, 135, 105, .3], [640, 100, 55, .1]].forEach(function (k, j) {
        c.save(); c.translate(k[0], k[1]); c.rotate(k[3]); c.fillStyle = j % 2 ? b : a; c.beginPath(); c.moveTo(0, -k[2]); c.lineTo(k[2] * .8, 0); c.lineTo(0, k[2]); c.lineTo(-k[2] * .8, 0); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -k[2]); c.lineTo(0, k[2]); c.moveTo(-k[2] * .8, 0); c.quadraticCurveTo(0, -k[2] * .7, k[2] * .8, 0); c.stroke();
        c.strokeStyle = a; c.lineWidth = 3; c.beginPath(); c.moveTo(0, k[2]); c.quadraticCurveTo(24, k[2] + 22, 0, k[2] + 44); c.stroke(); c.restore();
      });
    } else if (kind === 'colours') {
      var pal = ['#e0457b', '#f2a71b', '#3fa66b', '#7b5bc4', '#ef6c35'];
      for (i = 0; i < 46; i++) { x = (i * 263) % W; y = 20 + (i * i * 37) % 250; c.globalAlpha = .85; c.fillStyle = pal[i % 5]; c.beginPath(); c.arc(x, y, 10 + (i * 17) % 46, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    } else if (kind === 'diyas') {
      for (i = 0; i < 5; i++) {
        x = 140 + i * 200; y = 190 + (i % 2) * 34;
        c.fillStyle = 'rgba(255,214,120,.28)'; c.beginPath(); c.arc(x, y - 40, 88, 0, 7); c.fill();
        c.fillStyle = '#ffd257'; c.beginPath(); c.moveTo(x, y - 100); c.quadraticCurveTo(x + 36, y - 36, x, y - 12); c.quadraticCurveTo(x - 36, y - 36, x, y - 100); c.fill();
        c.fillStyle = '#b5532a'; c.beginPath(); c.moveTo(x - 74, y - 14); c.lineTo(x + 74, y - 14); c.quadraticCurveTo(x + 40, y + 48, x, y + 48); c.quadraticCurveTo(x - 40, y + 48, x - 74, y - 14); c.fill();
      }
    } else if (kind === 'burst') {
      [[190, 150, 120], [880, 155, 125], [560, 95, 75]].forEach(function (f, j) {
        c.strokeStyle = j % 2 ? b : a; c.lineWidth = 9; c.lineCap = 'round';
        for (i = 0; i < 14; i++) { var t = i * Math.PI / 7; c.beginPath(); c.moveTo(f[0] + Math.cos(t) * f[2] * .35, f[1] + Math.sin(t) * f[2] * .35); c.lineTo(f[0] + Math.cos(t) * f[2], f[1] + Math.sin(t) * f[2]); c.stroke(); }
      });
    } else { // toran: marigold garland over a shop door
      for (var s = 0; s < 4; s++) for (i = 0; i <= 14; i++) {
        var t2 = i / 14; x = s * 270 + t2 * 270; y = 26 + Math.sin(t2 * Math.PI) * 120;
        c.fillStyle = i % 2 ? a : b; c.beginPath(); c.arc(x, y, 21, 0, 7); c.fill();
      }
      for (s = 1; s < 4; s++) for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? b : a; c.beginPath(); c.arc(s * 270, 50 + i * 34, 19, 0, 7); c.fill(); }
    }
  }
  function drawOffer() {
    var cv = $('offerCanvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height, f = FESTIVALS[S.festival], teal = S.tone !== 'amber';
    var bg = teal ? '#0b3b3c' : '#f2a71b', fg = teal ? '#fff' : '#2b1b00', hot = teal ? '#f2a71b' : '#0b3b3c';
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    festivalArt(c, W, f.art, teal ? '#f2a71b' : '#0b3b3c', teal ? '#e9702f' : '#b8401c');
    c.fillStyle = fg; var y = fit(c, f.hi, W / 2, 312, W - 120, 92, 1, '800', DISP, 1);
    fit(c, f.en, W / 2, y, W - 160, 44, 1, '500', BODY, 1);
    // offer board
    c.fillStyle = '#fff'; c.fillRect(60, 500, W - 120, 440);
    c.strokeStyle = hot; c.lineWidth = 10; c.strokeRect(80, 520, W - 160, 400);
    var text = S.offer.trim() || 'Add your offer in the form', max = W - 260, size = 150, lines;
    for (; size > 40; size -= 4) { c.font = '800 ' + size + 'px ' + DISP; lines = wrapText(c, text, max); if (lines.length * size * .98 <= 300 && lines.every(function (l) { return c.measureText(l).width <= max; })) break; }
    c.fillStyle = '#0b3b3c'; c.textAlign = 'center';
    var top = 705 - (lines.length - 1) * size * .49;
    lines.forEach(function (l, i) { c.fillText(l, W / 2, top + i * size * .98 + size * .3); });
    if (S.offerTill.trim()) { c.fillStyle = '#7a4b00'; fit(c, 'Valid till ' + S.offerTill, W / 2, 855, max, 42, 1, '700', BODY, 1); }
    c.fillStyle = hot; y = fit(c, shopName(), W / 2, 985, W - 120, 100, 1, '800', DISP, 1);
    c.fillStyle = fg; y = fit(c, S.address || CATS[S.category].label, W / 2, y + 2, W - 140, 42, 1, '500', BODY, 1);
    c.fillStyle = hot; c.fillRect(0, H - 130, W, 130);
    c.fillStyle = teal ? '#2b1b00' : '#fff';
    var d = phoneDigits(S.phone);
    fit(c, d ? 'WhatsApp ' + d.slice(0, 5) + ' ' + d.slice(5) : 'Message us on WhatsApp', W / 2, H - 106, W - 120, 66, 1, '700', BODY, 1);
    demoTag(c, W, 440);
  }
  function exportCanvas(id, name) { $(id).toBlob(function (b) { save(b, name); }, 'image/png'); }
  function printCanvas(id) {
    var img = new Image();
    img.onload = function () {
      $('printArea').replaceChildren(img); document.body.classList.add('poster-print');
      window.print();
    };
    img.src = $(id).toDataURL('image/png');
  }
  window.addEventListener('afterprint', function () { document.body.classList.remove('poster-print'); });

  /* ---------- Google profile kit ---------- */
  function renderGoogle() {
    var cat = CATS[S.category], list = serviceList(), n = shopName();
    var d = n + ' is a ' + cat.label.toLowerCase() + (S.address.trim() ? ' at ' + S.address.trim() : '') + '.';
    if (S.tagline.trim()) d += ' ' + S.tagline.trim().replace(/\.$/, '') + '.';
    if (list.length) d += ' We offer ' + list.slice(0, 5).map(function (x) { return x.n.toLowerCase(); }).join(', ') + '.';
    if (S.days.length) d += ' Open ' + time12(S.open) + ' to ' + time12(S.close) + ', ' + daysText() + '.';
    d += ' Message us on WhatsApp to ask or book.';
    $('gDesc').textContent = d.slice(0, 750);
    $('gServ').textContent = list.length ? list.map(function (x) { return x.n + (x.p ? ': ' + x.p : ''); }).join('\n') : 'Add services in the form.';
    $('gReply').textContent = 'नमस्ते, ' + n + ' आने और समय निकालकर रिव्यू लिखने के लिए धन्यवाद। आपकी राय से हमें बेहतर होने में मदद मिलती है। फिर मिलते हैं!';
    $('reviewMsg').textContent = 'नमस्ते! ' + n + ' आने के लिए धन्यवाद। आपका अनुभव कैसा रहा? एक मिनट निकालकर Google पर अपनी सच्ची राय लिखें:\n' + (httpUrl(S.review) || '(review link)');
    $('gCount').textContent = S.ticks.length + ' of ' + GOOGLE_STEPS.length + ' setup steps done';
    $('gChecks').innerHTML = GOOGLE_STEPS.map(function (t, i) {
      return '<label><input type="checkbox" data-tick="' + i + '"' + (S.ticks.indexOf(i) >= 0 ? ' checked' : '') + '><span>' + t + (i === 1 ? ': ' + cat.google : '') + '</span></label>';
    }).join('');
  }

  /* ---------- Weekly Hindi report ---------- */
  var ROWS = [['enq', 'WhatsApp enquiries'], ['call', 'Calls'], ['rev', 'New reviews'], ['rate', 'Rating']];
  function reportText() {
    var r = S.report, L = [];
    L.push('नमस्ते! *' + shopName() + '* की इस हफ्ते की रिपोर्ट' + (S.demo ? ' (डेमो)' : ''), '');
    L.push('💬 WhatsApp पूछताछ: ' + r.enq + ' (पिछले हफ्ते ' + r.enqPrev + ')');
    L.push('📞 फोन कॉल: ' + r.call + ' (पिछले हफ्ते ' + r.callPrev + ')');
    L.push('⭐ नए Google रिव्यू: ' + r.rev + ' (पिछले हफ्ते ' + r.revPrev + ')');
    L.push('📈 रेटिंग: ' + (r.rate > r.ratePrev ? r.ratePrev.toFixed(1) + ' से बढ़कर ' + r.rate.toFixed(1) : r.rate < r.ratePrev ? r.ratePrev.toFixed(1) + ' से घटकर ' + r.rate.toFixed(1) : r.rate.toFixed(1) + ', कोई बदलाव नहीं'), '');
    var tip = r.rate < r.ratePrev ? 'नए रिव्यू पढ़ें और हर एक का जवाब दें।' : r.rev < 5 ? 'हर ग्राहक को काउंटर वाला QR दिखाएं और रिव्यू मांगें।' :
      r.enq < r.enqPrev ? 'WhatsApp स्टेटस पर नया ऑफर पोस्टर लगाएं।' : 'जिन्होंने WhatsApp पर पूछा था, उन्हें एक बार फिर मैसेज करें।';
    L.push('इस हफ्ते का काम: ' + tip);
    return L.join('\n');
  }
  function renderReport(inputsToo) {
    var r = S.report;
    $('tiles').innerHTML = ROWS.map(function (x) {
      var a = r[x[0]], b = r[x[0] + 'Prev'], dp = x[0] === 'rate' ? 1 : 0, diff = a - b;
      return '<div>' + x[1] + '<strong>' + a.toFixed(dp) + '</strong><small>' + (Math.abs(diff) < .05 ? 'Same as last week' : Math.abs(diff).toFixed(dp) + (diff > 0 ? ' more' : ' less') + ' than last week') + '</small></div>';
    }).join('');
    $('hindi').textContent = reportText().replace(/\*/g, '');
    if (inputsToo) $('reportInputs').innerHTML = '<span></span><b>This week</b><b>Last week</b>' + ROWS.map(function (x) {
      var at = x[0] === 'rate' ? ' max="5" step="0.1"' : ' max="9999"';
      return '<span>' + x[1] + '</span>' + ['', 'Prev'].map(function (p) { return '<input type="number" min="0"' + at + ' data-rep="' + x[0] + p + '" value="' + r[x[0] + p] + '" aria-label="' + x[1] + (p ? ', last week' : ', this week') + '">'; }).join('');
    }).join('');
  }

  /* ---------- Form, tabs and wiring ---------- */
  var S, form = $('form'), F = form.elements, tab = 'gap', timer;
  var REQUIRED = [['name', 'business name'], ['tagline', 'tagline'], ['services', 'services'], ['phone', 'WhatsApp number'], ['address', 'address'], ['review', 'review link'], ['offer', 'offer'], ['myReviews', 'review count'], ['coReviews', 'competitor reviews'], ['coRating', 'competitor rating']];

  function fillForm() {
    ['name', 'category', 'tagline', 'services', 'open', 'close', 'phone', 'address', 'review', 'offer', 'offerTill'].forEach(function (k) { F[k].value = S[k]; });
    ['myReviews', 'coReviews', 'myRating', 'coRating'].forEach(function (k) { F[k].value = S[k] || ''; });
    ['mySite', 'coSite', 'myInsta', 'coInsta'].forEach(function (k) { F[k].checked = S[k]; });
    document.querySelectorAll('#days input').forEach(function (i) { i.checked = S.days.indexOf(+i.value) >= 0; });
    $('festival').value = S.festival;
    renderReport(true);
  }
  function readForm() {
    ['name', 'category', 'tagline', 'services', 'phone', 'address', 'review', 'offer', 'offerTill'].forEach(function (k) { S[k] = F[k].value; });
    if (F.open.value) S.open = F.open.value;
    if (F.close.value) S.close = F.close.value;
    ['myReviews', 'coReviews'].forEach(function (k) { S[k] = Math.round(num(F[k].value)); });
    ['myRating', 'coRating'].forEach(function (k) { S[k] = Math.min(5, num(F[k].value)); });
    ['mySite', 'coSite', 'myInsta', 'coInsta'].forEach(function (k) { S[k] = F[k].checked; });
    S.days = [].filter.call(document.querySelectorAll('#days input'), function (i) { return i.checked; }).map(function (i) { return +i.value; });
  }
  function missing() { return REQUIRED.filter(function (r) { return !S[r[0]]; }); }
  function render() {
    var miss = missing(), done = REQUIRED.length - miss.length;
    $('progLabel').textContent = miss.length ? done + ' of ' + REQUIRED.length + ' details filled' : 'All details filled';
    $('progBar').style.width = done / REQUIRED.length * 100 + '%';
    $('nextMissing').textContent = miss.length ? 'Add ' + miss[0][1] : '';
    var demoNum = phoneDigits(S.phone) === DEMO_PHONE, pBad = S.phone.trim() && !demoNum && !phoneOk(S.phone), rBad = S.review.trim() && !httpUrl(S.review);
    $('phoneErr').textContent = pBad ? 'Enter a 10 digit Indian mobile number.' : ''; F.phone.setAttribute('aria-invalid', !!pBad);
    $('reviewErr').textContent = rBad ? 'Paste the full link, starting with https://' : ''; F.review.setAttribute('aria-invalid', !!rBad);
    $('demoNote').hidden = !S.demo;
    document.querySelectorAll('[data-sample]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sample === S.sample); });
    document.querySelectorAll('[data-tone]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tone === S.tone); });
    ({ gap: renderGap, site: renderSite, qr: function () { drawQr(); renderGoogle(); }, offer: drawOffer, google: renderGoogle, report: function () { renderReport(false); } })[tab]();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: the app still works */ }
  }
  function show(id, focus) {
    tab = id;
    document.querySelectorAll('[role=tab]').forEach(function (b) {
      var on = b.id === 't-' + id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('p-' + b.id.slice(2)).hidden = !on;
      if (on) { if (focus) b.focus(); var p = b.parentNode; p.scrollLeft = b.offsetLeft - p.offsetLeft - 60; }
    });
    render();
  }
  function start(state) { S = state; fillForm(); render(); }

  // A share link opens only the shop's website, full screen.
  function showLive() {
    var m = location.hash.match(/^#shop=([\w-]+)$/);
    if (!m) return false;
    try { S = clean(unpack(m[1])); } catch (e) { return false; }
    var f = document.createElement('iframe'), p = document.createElement('p');
    f.title = shopName(); f.setAttribute('sandbox', 'allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox'); f.srcdoc = buildSite();
    p.innerHTML = 'Preview made with <a href="./">Dukaan Dost</a>';
    $('live').replaceChildren(f, p); $('live').hidden = false; $('app').hidden = true; document.title = shopName();
    return true;
  }
  window.addEventListener('hashchange', function () { if (/^#shop=/.test(location.hash)) location.reload(); });
  if (showLive()) return;

  $('days').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (i) { return '<label><input type="checkbox" value="' + i + '"><span>' + DAYS[i] + '</span></label>'; }).join('');
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* start with the sample */ }
  S = saved ? clean(saved) : fromSample('gym');
  fillForm(); show('gap');
  if (document.fonts) Promise.all(['800 40px "Baloo 2"', '700 40px Mukta', '500 40px Mukta'].map(function (f) { return document.fonts.load(f, 'Aअ'); })).then(render, render);

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { readForm(); render(); }, 250); });
  $('nextMissing').onclick = function () { var m = missing()[0]; if (m) F[m[0]].focus(); };
  document.querySelectorAll('[data-sample]').forEach(function (b) { b.onclick = function () { clearTimeout(timer); start(fromSample(b.dataset.sample)); toast('Demo ' + CATS[b.dataset.sample].label.toLowerCase() + ' loaded'); }; });
  $('reset').onclick = function () {
    clearTimeout(timer); start(blank()); F.name.focus();
    toast('Form cleared. Pick a demo shop to bring sample data back.');
  };

  document.querySelectorAll('[role=tab]').forEach(function (b, i, all) {
    b.onclick = function () { show(b.id.slice(2)); };
    b.onkeydown = function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show(all[(i + d + all.length) % all.length].id.slice(2), true); }
    };
  });
  document.addEventListener('click', function (e) {
    var id = e.target.dataset && e.target.dataset.copy;
    if (id) copy($(id).textContent, 'Copied');
  });

  $('pace').oninput = function () { S.pace = +this.value; render(); };
  $('gapShare').onclick = function () { openUrl(waUrl('', gapMessage())); };
  $('gapPrint').onclick = function () { window.print(); };

  $('siteOpen').onclick = function () { openUrl(shareLink()); };
  $('siteCopy').onclick = function () { copy(shareLink(), 'Share link copied'); };
  $('siteDownload').onclick = function () { save(new Blob([buildSite()], { type: 'text/html' }), slug() + '.html'); };
  document.querySelectorAll('[data-view]').forEach(function (b) {
    b.onclick = function () {
      $('browser').classList.toggle('phone-view', b.dataset.view === 'phone');
      document.querySelectorAll('[data-view]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    };
  });

  $('qrDown').onclick = function () { exportCanvas('qrCanvas', slug() + '-review-qr.png'); };
  $('qrPrint').onclick = function () { printCanvas('qrCanvas'); };
  $('qrTest').onclick = function () { openUrl(httpUrl(S.review)); };
  $('festival').onchange = function () { S.festival = this.value; render(); };
  document.querySelectorAll('[data-tone]').forEach(function (b) { b.onclick = function () { S.tone = b.dataset.tone; render(); }; });
  $('offerDown').onclick = function () { exportCanvas('offerCanvas', slug() + '-offer.png'); };
  $('offerPrint').onclick = function () { printCanvas('offerCanvas'); };

  $('gChecks').onchange = function (e) {
    var i = +e.target.dataset.tick;
    S.ticks = S.ticks.filter(function (t) { return t !== i; }); if (e.target.checked) S.ticks.push(i);
    render(); var again = document.querySelector('[data-tick="' + i + '"]'); if (again) again.focus();
  };
  $('reportInputs').oninput = function (e) {
    var k = e.target.dataset.rep; if (!k) return;
    S.report[k] = k.indexOf('rate') === 0 ? Math.min(5, num(e.target.value)) : Math.round(num(e.target.value)); render();
  };
  $('repSend').onclick = function () { openUrl(waUrl(S.phone, reportText())); };
  $('repSpeak').onclick = function () {
    var sp = window.speechSynthesis, btn = this;
    if (!sp) return toast('This browser cannot read text aloud.');
    if (sp.speaking) { sp.cancel(); return; }
    var voices = sp.getVoices(), hi = voices.filter(function (v) { return /^hi/i.test(v.lang); })[0];
    if (voices.length && !hi) return toast('No Hindi voice on this device. It works on most Android phones.');
    var u = new SpeechSynthesisUtterance(reportText().replace(/[*\u2b50]|[\ud800-\udbff][\udc00-\udfff]/g, ''));
    u.lang = 'hi-IN'; if (hi) u.voice = hi; u.rate = .95;
    btn.textContent = 'Stop'; u.onend = u.onerror = function () { btn.textContent = 'Listen in Hindi'; };
    sp.speak(u);
  };

  $('toPreview').onclick = function () { $('workspace').scrollIntoView(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { $('toPreview').classList.toggle('off', en[0].isIntersecting); }).observe($('workspace'));
})();
