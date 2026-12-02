// Renders header, hero text and all content sections from window.PORTFOLIO.
(() => {
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const ext = href => href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';

  // a link, or plain text when there is no url
  const lk = (text, url, cls = '') => url ? `<a class="${cls}" href="${esc(url)}"${ext(url)}>${esc(text)}</a>` : esc(text);
  const item = x => Array.isArray(x) ? lk(x[0] + ' ↗', x[1]) : esc(x);

  // ---- hero text, motto and the key numbers
  $('#urdu-name').textContent = D.urdu;
  $('#blurb').textContent = D.blurb;
  const [q1, qem, q2, qby] = D.quote;
  $('#motto-text').innerHTML = `“${esc(q1)}<em>${esc(qem)}</em>${esc(q2)}”`;
  $('#motto-by').textContent = qby;
  $('#keydata').innerHTML = D.keyData.map(([v, l]) => `<div class="kd reveal"><dd>0</dd><dt>${esc(l)}</dt></div>`).join('');
  const kd = $('#keydata');
  const runCount = () => {
    const dds = [...kd.querySelectorAll('dd')], t0 = performance.now();
    (function count(now) {
      const p = reduce ? 1 : Math.min(1, (now - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
      dds.forEach((dd, i) => { dd.textContent = fmt(D.keyData[i][0] * e); });
      if (p < 1) requestAnimationFrame(count);
    })(t0);
  };
  if (reduce || !('IntersectionObserver' in window)) runCount();
  else { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { runCount(); o.disconnect(); } }, { threshold: 0.3 }); o.observe(kd); }

  // ---- glass nav: menu toggle on phones, frosted state once the page scrolls
  const nav = $('.glass-nav'), tog = $('.nav-toggle');
  tog.addEventListener('click', () => { const open = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', open); });
  nav.addEventListener('click', e => { if (e.target.closest('.nav-links a')) { nav.classList.remove('open'); tog.setAttribute('aria-expanded', 'false'); } });
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---- small charts built from real numbers
  function viz(v) {
    if (v.type === 'tables') {
      return `<div class="tables">${v.items.map((t, i) => `<span class="${i === v.items.length - 1 ? 'more' : ''}">${esc(t)}</span>`).join('')}</div>`;
    }
    const max = v.max || Math.max(...v.items.map(i => i[1]));
    const rows = v.items.map(([label, val, hi]) => `
      <div class="bar-row${hi ? ' hi' : ''}">
        <span class="bl">${esc(label)}</span>
        <span class="bar"><i style="--w:${Math.max(1.5, val / max * 100)}%"></i></span>
        <span class="bv">${fmt(val, v.decimals || (val % 1 ? 1 : 0))}${esc(v.unit || '')}</span>
      </div>`).join('');
    return `<div class="bars">${rows}</div>${v.caption ? `<p class="cap">${esc(v.caption)}</p>` : ''}`;
  }

  const section = (id, num, title, kicker, body) => `
    <section class="sec" id="${id}">
      <header class="sec-head"><span class="k">${num}</span><h2>${title}</h2><span class="k kick">${kicker}</span></header>
      ${body}
    </section>`;

  const projects = D.projects.map((p, i) => `
    <article class="card reveal" id="${p.id}">
      <header class="card-top"><span>P.${String(i + 1).padStart(2, '0')}</span><span>${esc(p.tag)}</span></header>
      <h3>${esc(p.title)}</h3>
      <p class="sub">${esc(p.sub)}</p>
      <div class="metric"><b>${esc(p.metric)}</b><span>${esc(p.metricLabel)}</span></div>
      <div class="viz">${viz(p.viz)}</div>
      <ul class="facts">${p.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <p class="desc">${esc(p.desc)}</p>
      <footer class="card-foot">
        <span class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</span>
        <span class="card-links">${p.links ? p.links.map(([t, u]) => lk(t + ' ↗', u)).join('') : '<span class="k">INDUSTRY WORK</span>'}</span>
      </footer>
    </article>`).join('');

  const pubs = D.publications.map(p => `
    <li class="pub reveal">
      <span class="pid">${esc(p.id)}</span>
      <div><p class="ptitle">${lk(p.title, p.link)}</p><p class="k">${esc(p.authors)} · ${esc(p.venue)}${p.code ? ` · ${lk('CODE ↗', p.code)}` : ''}</p></div>
      <span class="status s-${p.status.split(' ')[0].toLowerCase()}">${esc(p.status)}</span>
    </li>`).join('');

  const exp = D.experience.map(e => `
    <li class="job reveal">
      <span class="when">${esc(e.when)}</span>
      <div><p class="role">${esc(e.role)}</p><p class="org">${lk(e.org, e.url)}</p>
      <ul>${e.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    </li>`).join('');

  const E = D.education;
  const edu = `
    <div class="edu reveal">
      <div class="edu-main">
        <p class="k">${esc(E.when)}</p>
        <h3>${esc(E.degree)}</h3>
        <p class="org">${lk(E.school, E.url)}</p>
        <p class="grade">${esc(E.grade)}</p>
        <p class="thesis"><span class="k">THESIS</span>${esc(E.thesis)}</p>
      </div>
      <ul class="courses">${E.courses.map(([c, g]) => `<li><span>${esc(c)}</span><b>${esc(g)}</b></li>`).join('')}</ul>
    </div>`;

  const skills = `<div class="skills">${D.skills.map(([g, items]) => `
    <div class="skill reveal"><p class="k">${esc(g)}</p><div class="chips">${items.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('')}</div>`;

  const B = D.beyond, list = (title, items) => `<div class="bx reveal"><p class="k">${title}</p><ul>${items}</ul></div>`;
  const beyond = `<div class="beyond">
    ${list('WRITING', B.writing.map(([t, w, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a><span class="k"> ${esc(w)}</span></li>`).join(''))}
    ${list('CONFERENCES & INTERNATIONAL', B.events.map(e => `<li>${item(e)}</li>`).join(''))}
    ${list('AWARDS', B.awards.map(e => `<li>${esc(e)}</li>`).join(''))}
    ${list('LANGUAGES', B.languages.map(([l, v]) => `<li><span>${esc(l)}</span><span class="k"> ${esc(v)}</span></li>`).join(''))}
    ${list('CERTIFICATIONS', B.certs.map(e => `<li>${item(e)}</li>`).join(''))}
    ${list('VOLUNTEERING', B.volunteering.map(e => `<li>${esc(e)}</li>`).join(''))}
  </div>`;


  const reading = `
    <article class="reading reveal" id="reading">
      <div class="rd-copy">
        <p class="eyebrow">Reading</p>
        <h3>My library</h3>
        <p>A member of the Islamabad Readers Book Club. These are books I have read, from Plato to Pressfield; open any of them for its main theme and what I took from it.</p>
        <a class="btn-light" id="lib-link" href="#library">Enter my library <span class="arr">→</span></a>
        <p class="creative">Creative work with Greek philosophy and literature: <a href="https://european-philosophy.vercel.app" target="_blank" rel="noopener">European Philosophy</a> · <a href="https://eternity-twin-nlp.vercel.app/brain" target="_blank" rel="noopener">Eternity Twin</a></p>
      </div>
      <div class="mini-shelf" id="mini-shelf" aria-label="Books in my library"></div>
    </article>`;

  $('#content').innerHTML =
    section('work', '§01', 'Selected work', '8 PROJECTS · REAL NUMBERS', `<div class="cards">${projects}</div>`) +
    section('research', '§02', 'Research', '1 PUBLISHED · 1 PRESENTED · 2 UNDER REVIEW', `<ol class="pubs">${pubs}</ol>`) +
    section('experience', '§03', 'Experience', 'INDUSTRY · RESEARCH · TEACHING', `<ol class="jobs">${exp}</ol>`) +
    section('education', '§04', 'Education', 'PIEAS · ISLAMABAD', edu) +
    section('toolkit', '§05', 'Toolkit', 'WHAT I BUILD WITH', skills) +
    section('beyond', '§06', 'Beyond the code', 'WRITING · TRAVEL · SERVICE', beyond) +
    section('reading-sec', '§07', 'Library', '24 BOOKS · PLATO TO PRESSFIELD', reading);

  $('#contact').innerHTML = `
    <div class="contact-grid">
      <figure class="portrait reveal"><img src="assets/portrait.jpg" alt="Inayat Arshad" width="700" height="900" loading="lazy"><figcaption class="k">INAYAT ARSHAD · ISLAMABAD</figcaption></figure>
      <div class="contact-copy">
        <p class="k">§08 · CONTACT</p>
        <h2>Let's build data infrastructure that leaves no language behind.</h2>
        <a class="contact-mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a>
        <div class="contact-links">${D.links.map(([l, u]) => `<a href="${esc(u)}"${ext(u)}>${esc(l)} ↗</a>`).join('')}</div>
      </div>
    </div>
    <p class="k foot-line">© ${new Date().getFullYear()} ${esc(D.name)} · BUILT BY HAND · THREE.JS + VANILLA JS</p>`;

  // ---- reveal on scroll (bars grow when their card enters)
  const els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach(e => io.observe(e));
  }

  // ---- hero callouts link to their project cards (callouts are created by hero3d.js)
  document.addEventListener('click', e => {
    const c = e.target.closest('.callout');
    if (!c) return;
    const i = [...c.parentNode.children].indexOf(c), to = D.layers[i] && D.layers[i].to;
    const el = to && document.getElementById(to);
    if (el) { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); }
  });
})();
