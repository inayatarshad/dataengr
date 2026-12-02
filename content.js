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
  $('#blurb').textContent = D.blurb;
  const [q1, qem, q2, qby] = D.quote;
  $('#motto-text').innerHTML = `“${esc(q1)}<em>${esc(qem)}</em>${esc(q2)}”`;
  $('#motto-by').textContent = qby;

  // ---- glass nav: menu toggle on phones, frosted state once the page scrolls
  const nav = $('.glass-nav'), tog = $('.nav-toggle');
  tog.addEventListener('click', () => { const open = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', open); });
  nav.addEventListener('click', e => { if (e.target.closest('.nav-links a')) { nav.classList.remove('open'); tog.setAttribute('aria-expanded', 'false'); } });

  /* liquid glass (same technique as the NLP portfolio): a lens map drawn to the nav's exact size.
     Red and green store how far, left/right and up/down, to look for the pixel shown (128 = straight
     through). Only a band along the rounded rim bends, strongest at the very edge, always inward. */
  {
    const feImg = document.getElementById('nav-map');
    const chromium = /Chrome\//.test(navigator.userAgent) && !/Firefox\//.test(navigator.userAgent);
    if (feImg && chromium && CSS.supports('backdrop-filter', 'url(#nav-refract)')) {
      const cv = document.createElement('canvas'), cx = cv.getContext('2d');
      let lastW = 0, lastH = 0;
      const draw = () => {
        const w = Math.round(nav.offsetWidth), h = Math.round(nav.offsetHeight);
        if (!w || !h || (w === lastW && h === lastH)) return;
        lastW = w; lastH = h; cv.width = w; cv.height = h;
        const img = cx.createImageData(w, h), d = img.data;
        const r = Math.min(h / 2, parseFloat(getComputedStyle(nav).borderTopLeftRadius) || h / 2), band = Math.min(20, r);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const qx = Math.min(Math.max(x + .5, r), w - r), qy = Math.min(Math.max(y + .5, r), h - r);
          let vx = qx - (x + .5), vy = qy - (y + .5);
          const len = Math.hypot(vx, vy);
          let fx = 128, fy = 128;
          if (len > 0) {
            const edge = r - len;
            if (edge < band) { const t = 1 - Math.max(0, edge) / band, m = t * t; vx /= len; vy /= len; fx = 128 + vx * m * 127; fy = 128 + vy * m * 127; }
          } else {
            const top = y + .5, bot = h - (y + .5), e = Math.min(top, bot);
            if (e < band) { const t = 1 - e / band; fy = 128 + (top < bot ? 1 : -1) * t * t * 127; }
          }
          const i = (y * w + x) * 4; d[i] = fx; d[i + 1] = fy; d[i + 2] = 128; d[i + 3] = 255;
        }
        cx.putImageData(img, 0, 0);
        feImg.setAttribute('width', w); feImg.setAttribute('height', h);
        feImg.setAttribute('href', cv.toDataURL());
      };
      draw(); nav.classList.add('liquid');
      if ('ResizeObserver' in window) new ResizeObserver(draw).observe(nav); else addEventListener('resize', draw);
      if (document.fonts) document.fonts.ready.then(() => { lastW = 0; draw(); });
    }
  }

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

  const writing = `
    <p class="writing-intro">I write for <b>Paradigm Shift</b>, explaining AI to general readers.</p>
    <div class="articles">${B.writing.map(([t, w, u], i) => `
      <a class="article reveal" href="${esc(u)}" target="_blank" rel="noopener">
        <span class="art-top"><span class="art-n">${String(i + 1).padStart(2, '0')}</span><span class="art-pub">${esc(w)}</span></span>
        <h3>${esc(t)}</h3>
        <span class="art-read">Read the article <i>↗</i></span>
      </a>`).join('')}</div>`;

  $('#content').innerHTML =
    section('work', '§01', 'Selected work', '8 PROJECTS · REAL NUMBERS', `<div class="cards">${projects}</div>`) +
    section('research', '§02', 'Research', '1 PUBLISHED · 1 PRESENTED · 2 UNDER REVIEW', `<ol class="pubs">${pubs}</ol>`) +
    section('writing', '§03', 'Writing', 'PARADIGM SHIFT · SCIENTIA', writing) +
    section('experience', '§04', 'Experience', 'INDUSTRY · RESEARCH · TEACHING', `<ol class="jobs">${exp}</ol>`) +
    section('education', '§05', 'Education', 'PIEAS · ISLAMABAD', edu) +
    section('toolkit', '§06', 'Toolkit', 'WHAT I BUILD WITH', skills) +
    section('beyond', '§07', 'Beyond the code', 'TRAVEL · AWARDS · SERVICE', beyond) +
    section('reading-sec', '§08', 'Library', '24 BOOKS · PLATO TO PRESSFIELD', reading);

  $('#contact').innerHTML = `
    <div class="contact-grid">
      <figure class="portrait reveal"><img src="assets/portrait.jpg" alt="Inayat Arshad" width="700" height="900" loading="lazy"><figcaption class="k">INAYAT ARSHAD · ISLAMABAD</figcaption></figure>
      <div class="contact-copy">
        <p class="k">§09 · CONTACT</p>
        <h2>Let's build data infrastructure that leaves no language behind.</h2>
        <a class="contact-mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a>
        <div class="contact-links">${D.links.map(([l, u]) => `<a href="${esc(u)}"${ext(u)}>${esc(l)} ↗</a>`).join('')}</div>
      </div>
    </div>`;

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
