(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;
  /* ---- 9. my library ---- */
  {
  const INK = '#2a2016', GILT = '#e0c27a';
  const B = (t, a, short, y, word, theme, c, t2, w, h) => ({ t, a, short, y, word, theme, c, tx: t2 === 'ink' ? INK : GILT, w, h });
  const BOOKS = [
    B('The Republic', 'Plato', 'Plato', 'c. 375 BC', 'justice', 'What justice is, how a just city and a just soul are ordered, and why the just life is better than the unjust one.', '#e2d4ad', 'ink', 50, 214),
    B('Apology', 'Plato', 'Plato', 'c. 399 BC', 'the examined life', 'Socrates defends himself at his trial: the duty to question, integrity in the face of death, and the claim that the unexamined life is not worth living.', '#6c2a1d', 'gilt', 36, 196),
    B('East of Eden', 'John Steinbeck', 'Steinbeck', '1952', 'timshel', 'Good and evil passed down through two families, and the freedom to choose between them: timshel, “thou mayest”.', '#2f4a36', 'gilt', 52, 228),
    B('The Grapes of Wrath', 'John Steinbeck', 'Steinbeck', '1939', 'dignity', 'A family driven west by the Dust Bowl; dignity, solidarity and anger in the face of economic injustice.', '#a5772c', 'ink', 48, 222),
    B('Of Mice and Men', 'John Steinbeck', 'Steinbeck', '1937', 'loneliness', 'Friendship between two drifting workers, loneliness, and the fragility of a shared dream.', '#1f1b17', 'gilt', 34, 184),
    B('Crime and Punishment', 'Fyodor Dostoevsky', 'Dostoevsky', '1866', 'conscience', 'A murder justified by theory, and the guilt, suffering and redemption that follow.', '#5a1f22', 'gilt', 54, 232),
    B('The Idiot', 'Fyodor Dostoevsky', 'Dostoevsky', '1869', 'goodness', 'A wholly good and open-hearted man in a proud, money-minded society, and what such goodness costs.', '#24314b', 'gilt', 48, 226),
    B('Notes from Underground', 'Fyodor Dostoevsky', 'Dostoevsky', '1864', 'spite', 'A bitter narrator who rejects rational self-interest; freedom, spite and the limits of reason.', '#8b8170', 'ink', 34, 200),
    B('White Nights', 'Fyodor Dostoevsky', 'Dostoevsky', '1848', 'longing', 'Four nights on the Petersburg embankments: a lonely dreamer, a brief companionship, and a love that belongs to someone else.', '#c7d0cf', 'ink', 30, 180),
    B('The Stranger', 'Albert Camus', 'Camus', '1942', 'indifference', 'A man who will not pretend to feel what he does not; honesty, indifference and the absurd.', '#ece3c8', 'ink', 36, 192),
    B('The Myth of Sisyphus', 'Albert Camus', 'Camus', '1942', 'revolt', 'Life has no given meaning, and the answer is to live fully and rebel anyway. One must imagine Sisyphus happy.', '#3e4c50', 'gilt', 38, 206),
    B('The Plague', 'Albert Camus', 'Camus', '1947', 'solidarity', 'A town sealed off by plague, and the ordinary people who choose to fight it with decency rather than heroics.', '#8a3b26', 'gilt', 46, 218),
    B('The Fall', 'Albert Camus', 'Camus', '1956', 'judgement', 'A lawyer’s confession in an Amsterdam bar that slowly turns into an accusation of everyone listening.', '#d8cfb6', 'ink', 32, 188),
    B('The Sickness Unto Death', 'Søren Kierkegaard', 'Kierkegaard', '1849', 'despair', 'Despair as the failure to become oneself, and faith as the self resting in what made it.', '#4a2836', 'gilt', 42, 218),
    B('Beyond Good and Evil', 'Friedrich Nietzsche', 'Nietzsche', '1886', 'perspective', 'An attack on the hidden prejudices of philosophers and on inherited morality, and a call for free spirits.', '#141210', 'gilt', 44, 212),
    B('Being and Time', 'Martin Heidegger', 'Heidegger', '1927', 'being', 'What it means to be at all: human existence as being-in-the-world, care, time, and an honest relation to one’s own death.', '#2a2622', 'gilt', 56, 232),
    B('The Prince', 'Niccolò Machiavelli', 'Machiavelli', '1532', 'power', 'How power is won and kept, described as it is rather than as it ought to be.', '#7a2a1c', 'gilt', 36, 190),
    B('The Artist’s Way', 'Julia Cameron', 'Cameron', '1992', 'recovery', 'Recovering a blocked creative life through morning pages, artist dates and gentleness with oneself.', '#c9a961', 'ink', 46, 204),
    B('The War of Art', 'Steven Pressfield', 'Pressfield', '2002', 'resistance', 'Resistance, the force that keeps us from our work, and beating it by turning professional and showing up daily.', '#2b2b2b', 'gilt', 34, 186),
    B('The Death of Ivan Ilyich', 'Leo Tolstoy', 'Tolstoy', '1886', 'mortality', 'A judge’s proper, comfortable life seen truly only as he dies; what makes a life real.', '#59674c', 'gilt', 36, 198),
    B('Anna Karenina', 'Leo Tolstoy', 'Tolstoy', '1878', 'passion', 'Anna’s passion and its cost, set against Levin’s slow search for meaning, faith and family.', '#2c3d2f', 'gilt', 58, 230),
    B('The Count of Monte Cristo', 'Alexandre Dumas', 'Dumas', '1844', 'vengeance', 'Betrayal, a long and patient revenge, and the limits of a man playing Providence.', '#6b3a1f', 'gilt', 56, 224),
    B('Pale Fire', 'Vladimir Nabokov', 'Nabokov', '1962', 'interpretation', 'A 999-line poem and the commentary that hijacks it: a novel about reading, obsession and the stories we impose on texts.', '#1e3a4a', 'gilt', 42, 214),
    B('Speak, Memory', 'Vladimir Nabokov', 'Nabokov', '1951', 'memory', 'Nabokov’s autobiography: a Russian childhood, exile, and memory recovered in precise, luminous detail.', '#b9a27a', 'ink', 40, 206),
  ];
  const LEARNED = [
    'That justice is first an order inside a person before it is a rule between people. Plato made me ask whether I am governed by reason or by appetite, and the cave stays with me as a warning that what looks obvious may only be shadows.',
    'That saying “I do not know” is the beginning of wisdom, not a weakness. Socrates chose integrity over safety, and he taught me that questioning is a duty, even when it makes people uncomfortable.',
    'That we are not condemned by where we come from. Timshel, “thou mayest”, taught me that choice is what makes us human, and that every person can still choose the good.',
    'That dignity can survive even when everything else is taken away. The Joads showed me how people endure hardship together, and that a society is judged by how it treats the people it pushes aside.',
    'How deeply people need someone to belong to. George and Lennie showed me that loneliness is one of the heaviest things a person carries, and that a shared dream can hold people together even when it cannot come true.',
    'That no clever theory can silence the conscience. Raskolnikov’s suffering taught me that pride isolates us, and that redemption begins with admitting the truth and accepting love.',
    'That pure goodness can look like foolishness to the world. Prince Myshkin taught me that compassion has a cost, and that sincerity is rare and fragile in a society built on pride and money.',
    'That people do not always act in their own interest; sometimes we choose suffering just to prove that we are free. It made me wary of any system that treats humans as purely rational, a useful caution for anyone who models human behaviour with data.',
    'That one moment of real connection can be enough to fill a life. The dreamer showed me how loneliness makes us live in our imagination, and how to be grateful for a happiness even when it is not ours to keep.',
    'How much society expects us to perform our feelings. Meursault’s honesty is treated almost as a crime, and he taught me to face the absurdity of life with clear eyes instead of comforting pretence.',
    'That the absence of a given meaning is not a reason to give up. Camus taught me to find meaning in the effort itself: to keep pushing the rock, and still choose to be happy.',
    'That decency is a daily practice, not heroism. Dr Rieux taught me that doing one’s work honestly, in the face of suffering we cannot fully defeat, is itself a form of revolt.',
    'That we judge others most harshly to escape judging ourselves. Clamence made me look at my own self-image, and at how comfortable it is to feel righteous.',
    'That despair is not only sadness but the refusal to become who we truly are. Kierkegaard taught me that becoming a self is a lifelong task, and that it takes courage and faith.',
    'To question the values I inherited instead of accepting them as natural. Nietzsche taught me that every way of seeing is a perspective, and that thinking freely means examining even my own assumptions.',
    'That we are always already in a world before we start to think about it. Heidegger taught me to question the anonymous “they” that quietly decides for us, and that facing our own finitude is what makes an authentic life possible.',
    'To look at power as it actually works, not as we wish it worked. Machiavelli taught me to separate how things are from how they ought to be, which is the first step towards changing either.',
    'That creativity is recovered through habit rather than waited for. The morning pages taught me to write without judging myself, and to treat my curiosity as something worth protecting.',
    'That the force keeping me from my work has a name: Resistance. Pressfield taught me to stop waiting for inspiration, to show up every day, and to work like a professional.',
    'That a life can be correct and still not be real. Ivan’s death made me ask whether I am living by other people’s expectations, and showed me that honesty, kindness and love are what matter at the end.',
    'That happiness is found neither in passion alone nor in simply following society’s rules. Anna and Levin taught me that a meaningful life is built slowly, through work, family and faith in something larger than oneself.',
    'That all human wisdom can be held in two words, wait and hope. Dantès also taught me that revenge can consume a whole life, and that forgiveness is what finally sets a person free.',
    'That a commentary can reveal more about its reader than about its text. Kinbote made me wary of forcing my own story onto material, the same trap an annotator, or a model, can fall into.',
    'That memory is something we compose, not just something we store. Nabokov taught me to notice small details, because precision is a form of attention, and attention is a form of love.',
  ];
  BOOKS.forEach((b, i) => { b.learned = LEARNED[i]; });
  const lib = $('#library'), shelf = $('#shelf'), mini = $('#mini-shelf'), reader = $('#reader'), tome = $('#tome');
  const pgR = $('#pg-r'), cvF = $('#cv-front'), cvB = $('#cv-back'), rdCount = $('#rd-count');
  $('#lib-sub').textContent = `Books I have read · ${BOOKS.length} volumes`;
  /* two full shelves, with a few objects between the books */
  const ORN = {
    end: '<svg viewBox="0 0 34 150" width="34" height="150"><path d="M4 150V18Q4 6 16 6H22Q30 6 30 16V150Z" fill="#6e4b22"/><path d="M4 150V18Q4 6 16 6H22Q30 6 30 16V150Z" fill="url(#brass)" opacity=".9"/><path d="M9 26H25M9 132H25" stroke="#f3dc9e" stroke-width="1" opacity=".55"/><circle cx="17" cy="74" r="7" fill="none" stroke="#f3dc9e" stroke-width="1.2" opacity=".6"/></svg>',
    globe: '<svg viewBox="0 0 110 176" width="110" height="176"><circle cx="55" cy="66" r="44" fill="#c9b07a"/><circle cx="55" cy="66" r="44" fill="url(#globeShade)"/><g fill="none" stroke="#5b4220" stroke-width=".9" opacity=".7"><ellipse cx="55" cy="66" rx="16" ry="44"/><ellipse cx="55" cy="66" rx="32" ry="44"/><path d="M11 66H99M17 44H93M17 88H93"/></g><path d="M36 52Q44 40 58 46T74 62Q66 74 58 70T40 72Q30 64 36 52Z" fill="#7d6a3d" opacity=".55"/><path d="M60 82Q70 80 74 90T64 100Q58 94 60 82Z" fill="#7d6a3d" opacity=".5"/><path d="M5 66A50 50 0 0 1 105 66" fill="none" stroke="url(#brass)" stroke-width="4"/><path d="M55 16V22M55 110V140" stroke="url(#brass)" stroke-width="4"/><path d="M28 168Q55 132 82 168Z" fill="url(#brass)"/><rect x="22" y="166" width="66" height="8" rx="2" fill="#4a3116"/></svg>',
    candle: '<svg viewBox="0 0 64 150" width="64" height="150"><g class="flame"><path d="M32 22Q24 34 28 44Q32 50 36 44Q40 34 32 22Z" fill="#ffcf6a"/><path d="M32 32Q29 38 31 43Q33 45 34 42Q35 37 32 32Z" fill="#fff4cf"/></g><circle cx="32" cy="38" r="22" fill="#ffc35a" opacity=".16"/><path d="M31 44V52" stroke="#2a2016" stroke-width="1.4"/><rect x="22" y="52" width="20" height="74" rx="2" fill="#efe2c2"/><path d="M22 60Q27 66 26 76" stroke="#d6c39a" stroke-width="2" fill="none"/><path d="M8 140Q32 118 56 140Z" fill="url(#brass)"/><ellipse cx="32" cy="126" rx="18" ry="4" fill="url(#brass)"/><rect x="4" y="138" width="56" height="8" rx="3" fill="url(#brass)"/></svg>',
    stack: '<svg viewBox="0 0 120 64" width="120" height="64"><rect x="6" y="40" width="108" height="20" rx="2" fill="#5a1f22"/><path d="M10 44H110" stroke="#e0c27a" stroke-width=".8" opacity=".6"/><rect x="14" y="20" width="94" height="20" rx="2" fill="#2f4a36"/><path d="M18 24H104" stroke="#e0c27a" stroke-width=".8" opacity=".6"/><rect x="22" y="4" width="78" height="16" rx="2" fill="#a5772c"/><text x="61" y="15.5" text-anchor="middle" font-family="IM Fell English SC,serif" font-size="7.5" fill="#2a2016">LEXICON</text></svg>',
  };
  const half = Math.ceil(BOOKS.length / 2);
  const rows = [[ORN.end, ORN.globe], [ORN.end, ORN.stack]];
  const tails = [[ORN.end], [ORN.candle, ORN.end]];
  let html = '';
  [0, 1].forEach(r => {
    html += `<div class="shelf-row">` + rows[r].map(o => `<span class="orn" aria-hidden="true">${o}</span>`).join('');
    BOOKS.slice(r * half, (r + 1) * half).forEach((b, k) => {
      const i = r * half + k, w = Math.round(b.w * 1.28), h = Math.round(Math.min(b.h * 1.12, 262));
      const room = h - 40 - b.short.length * 7.5 - 8;
      const fs = Math.max(10, Math.min(17, room / (b.t.length * .52)));
      html += `<div class="bk"><button class="spine" type="button" data-i="${i}" aria-label="${b.t}, ${b.a}" style="--c:${b.c};--t:${b.tx};--w:${w}px;--h:${h}px;--i:${i}">` +
        `<span class="st" style="font-size:${fs.toFixed(1)}px">${b.t}</span><span class="sa">${b.short}</span></button></div>`;
    });
    html += tails[r].map(o => `<span class="orn" aria-hidden="true">${o}</span>`).join('') + `</div>`;
  });
  shelf.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>` +
    `<linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#7a5524"/><stop offset=".45" stop-color="#e3c27a"/><stop offset=".6" stop-color="#b48a45"/><stop offset="1" stop-color="#5e3f17"/></linearGradient>` +
    `<radialGradient id="globeShade" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs></svg>` + html);
  BOOKS.forEach((b, i) => {
    mini.insertAdjacentHTML('beforeend',
      `<a href="#library" data-i="${i}" title="${b.t}" aria-label="${b.t}, ${b.a}" style="--c:${b.c};--w:${Math.round(b.w * .5)}px;--h:${Math.round(b.h * .45)}px"></a>`);
  });
  const spines = [...shelf.querySelectorAll('.spine')];
  let cur = -1, pending = -1, libTimer = 0, savedY = null, restoreY = null, restoreTimer = 0;
  /* put the reader back exactly where they were when they entered the library */
  function restore() {
    if (restoreY == null) return;
    const put = () => { if (restoreY != null) scrollTo({ top: restoreY, behavior: 'instant' }); };
    put(); requestAnimationFrame(put); setTimeout(put, 90);
  }

  function fill(i) {
    const b = BOOKS[i];
    tome.style.setProperty('--c', b.c); tome.style.setProperty('--t', b.tx);
    cvF.innerHTML = `<p class="fr-orn">&#10087;</p><p class="fr-title">${b.t}</p><p class="fr-author">${b.a}</p>`;
    cvB.innerHTML = `<p class="bk-ex">From the library of Inayat Arshad</p><p class="bk-word">${b.word}</p><p class="bk-pos">n.</p><span class="bk-rule"></span><p class="bk-title">${b.t}</p>`;
    pgR.innerHTML = `<p class="rp-eyebrow">No. ${i + 1} of ${BOOKS.length} · first published ${b.y}</p><h3 class="rp-title">${b.t}</h3><p class="rp-author">${b.a}</p><hr class="rp-rule">` +
      `<p class="rp-lbl">Main theme</p><p class="rp-body">${b.theme}</p>` +
      `<p class="rp-lbl">What I learned</p><p class="rp-body">${b.learned}</p>`;
    pgR.scrollTop = 0;
    rdCount.textContent = `${i + 1} / ${BOOKS.length}`;
    spines.forEach((s, k) => s.classList.toggle('out', k === i));
  }
  function openReader(i) {
    cur = i; fill(i);
    reader.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      reader.classList.add('open');
      setTimeout(() => tome.classList.add('opened'), 380);
    }));
    $('#rd-close').focus({ preventScroll: true });
  }
  function closeReader(instant) {
    if (reader.hidden) return;
    const last = cur; cur = -1;
    tome.classList.remove('opened');
    const end = () => { reader.hidden = true; spines.forEach(s => s.classList.remove('out')); if (!instant && spines[last]) spines[last].focus({ preventScroll: true }); };
    if (instant || reduce) { reader.classList.remove('open'); end(); return; }
    setTimeout(() => reader.classList.remove('open'), 500);
    setTimeout(end, 860);
  }
  function step(d) {
    if (cur < 0) return;
    const next = (cur + d + BOOKS.length) % BOOKS.length;
    if (reduce) { cur = next; fill(next); return; }
    tome.classList.remove('opened');
    cur = next;
    setTimeout(() => { fill(next); tome.classList.add('opened'); }, 760);
  }
  function openLib() {
    if (!lib.hidden) return;
    clearTimeout(libTimer);
    savedY = scrollY;
    lib.hidden = false; lib.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => lib.classList.add('open')));
    $('#lib-back').focus({ preventScroll: true });
    if (pending >= 0) { const i = pending; pending = -1; setTimeout(() => openReader(i), reduce ? 0 : 650); }
  }
  function closeLib() {
    if (lib.hidden) return;
    closeReader(true);
    lib.classList.remove('open');
    document.documentElement.style.overflow = '';
    if (savedY != null) { restoreY = savedY; savedY = null; clearTimeout(restoreTimer); restoreTimer = setTimeout(() => { restoreY = null; }, 700); }
    restore();
    libTimer = setTimeout(() => { lib.hidden = true; }, reduce ? 0 : 450);
  }
  /* The library is a room on top of the page, not a separate page: opening it adds one
     history entry, so the browser's back button and "Back to the portfolio" both return
     to exactly where you were. Links are handled in script, so this also works where
     hash navigation is restricted (inside an embedded preview). */
  const isLib = () => location.hash === '#library';
  let pushed = false;
  function enter() {
    if (!isLib()) { try { history.pushState({ lib: 1 }, '', '#library'); pushed = true; } catch (e) { /* sandboxed: stay on this URL */ } }
    openLib();
  }
  function leave() {
    if (lib.hidden) return;
    closeLib();
    if (isLib()) {
      if (pushed) { pushed = false; try { history.back(); return; } catch (e) { /* fall through */ } }
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    }
  }
  const route = () => (isLib() ? openLib() : closeLib());
  addEventListener('popstate', () => { pushed = false; route(); restore(); });
  addEventListener('hashchange', route);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#library"]');
    if (!a) return;
    e.preventDefault();
    if (a.dataset.i != null) pending = +a.dataset.i;
    if (lib.hidden) enter();
    else if (pending >= 0) { openReader(pending); pending = -1; }
  });
  shelf.addEventListener('click', e => { const s = e.target.closest('.spine'); if (s) openReader(+s.dataset.i); });
  $('#lib-back').addEventListener('click', leave);
  $('#rd-close').addEventListener('click', () => closeReader());
  $('#rd-prev').addEventListener('click', () => step(-1));
  $('#rd-next').addEventListener('click', () => step(1));
  reader.addEventListener('click', e => { if (e.target === reader) closeReader(); });
  lib.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); if (!reader.hidden) closeReader(); else leave(); }
    else if (!reader.hidden && e.key === 'ArrowRight') step(1);
    else if (!reader.hidden && e.key === 'ArrowLeft') step(-1);
  });
  route();
  }

})();
