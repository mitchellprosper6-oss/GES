{
  // Mobile menu
  const btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  // Footer year
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Services page: show one group (commercial or research) at a time.
  // Without JavaScript both groups simply show one after the other.
  const groups = [...document.querySelectorAll('section.group')];
  if (groups.length) {
    const tabs = [...document.querySelectorAll('.tab')];
    const pick = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const grp = (target && target.closest('section.group')) || groups[0];
      groups.forEach(g => { g.hidden = g !== grp; });
      tabs.forEach(t => t.setAttribute('aria-current', String(t.dataset.group === grp.id)));
      if (target && target !== grp) target.scrollIntoView();
      else if (id) {
        const head = document.querySelector('.phead'), bar = document.querySelector('.top');
        window.scrollTo(0, Math.max(0, head.offsetTop + head.offsetHeight - bar.offsetHeight));
      }
    };
    window.addEventListener('hashchange', pick);
    pick();
  }

  // Library filter and search
  const lib = document.getElementById('lib');
  if (lib) {
    const chips = [...document.querySelectorAll('.chip')], q = document.getElementById('libq'), empty = document.getElementById('libEmpty');
    let cat = 'all';
    const apply = () => {
      const term = (q.value || '').trim().toLowerCase();
      let shown = 0;
      for (const it of lib.querySelectorAll('.item')) {
        const ok = (cat === 'all' || it.dataset.cat === cat) && (!term || it.textContent.toLowerCase().includes(term));
        it.hidden = !ok; if (ok) shown++;
      }
      empty.hidden = shown > 0;
    };
    chips.forEach(c => c.addEventListener('click', () => {
      cat = c.dataset.f; chips.forEach(x => x.setAttribute('aria-pressed', String(x === c))); apply();
    }));
    q.addEventListener('input', apply);
  }

  // Research papers search
  const pq = document.getElementById('paperq');
  if (pq) pq.addEventListener('input', () => {
    const term = pq.value.trim().toLowerCase(); let shown = 0;
    for (const li of document.querySelectorAll('#papers .paper')) {
      const ok = !term || li.textContent.toLowerCase().includes(term);
      li.hidden = !ok; if (ok) shown++;
    }
    document.getElementById('paperEmpty').hidden = shown > 0;
  });

  // "Know what type of service you will need?" quiz
  const quiz = document.getElementById('quizform');
  if (quiz) {
    const INFO = {
      'boundary-surveys': ['Boundary survey', 'An accurate, measured plan of the walls, fences, hedges and features that mark your boundary. Ideal for buying or selling, Land Registry, neighbour queries and new fences or extensions.', 'boundary-surveys.html'],
      'topographic': ['Topographic survey', 'A 2D and 3D plan of the levels, shape and features of your site. Ideal for planning applications, architects, landscaping and drainage.', 'topographic-surveys.html'],
      'construction': ['Construction and structural monitoring', 'Repeat surveys that track progress and movement of buildings, structures and sites over time.', 'services.html#construction'],
      'coal-tips': ['Coal tip survey', 'Measurement of ground movement, deformation and water regimes on coal tips.', 'services.html#coal-tips'],
      'rooftop-monitoring': ['Rooftop monitoring', 'Detailed drone images, thermal imaging and 3D models of your roof, without anyone working at height.', 'rooftop-monitoring.html'],
      'pipelines': ['Pipeline and equipment inspection', 'High-resolution and thermal drone imagery for inspection, leak detection and emergency response.', 'services.html#pipelines'],
      'flood-coastal': ['Flood and coastal erosion survey', 'Beach modelling, flood risk maps and water flow analysis to plan protection.', 'services.html#flood-coastal'],
      'cliffs': ['Cliff monitoring', 'Measurement of cliff deformation and erosion, with risk assessment.', 'services.html#cliffs'],
      'farmland': ['Farmland monitoring', 'Field-scale imagery for crop health, yield, drought and weeds.', 'services.html#farmland'],
      'invasive-species': ['Invasive plant species survey', 'Large-area surveys to find invasive plants early and target control.', 'services.html#invasive-species'],
      'research': ['Research survey', 'Research-driven drone mapping, close-range photogrammetry and change detection for your project.', 'services.html#research']
    };
    const ORDER = Object.keys(INFO); // ties go to the more common survey (boundary first)
    document.documentElement.classList.add('js');
    const steps = [...quiz.querySelectorAll('.qstep')];
    const back = document.getElementById('qback'), next = document.getElementById('qnext'), submit = document.getElementById('qsubmit');
    const prog = document.getElementById('qprog'), err = document.getElementById('qerr'), res = document.getElementById('qresult');
    let i = 0;
    const show = () => {
      steps.forEach((s, n) => s.classList.toggle('on', n === i));
      back.hidden = i === 0; next.hidden = i === steps.length - 1; submit.hidden = i !== steps.length - 1;
      prog.textContent = `Question ${i + 1} of ${steps.length}`; err.hidden = true;
    };
    const answered = () => !!steps[i].querySelector('input:checked');
    next.addEventListener('click', () => { if (!answered()) { err.hidden = false; return; } i++; show(); steps[i].querySelector('input').focus(); });
    back.addEventListener('click', () => { i--; show(); });
    quiz.addEventListener('submit', e => {
      e.preventDefault();
      if (!answered()) { err.hidden = false; return; }
      if (i < steps.length - 1) { next.click(); return; }
      const score = {};
      for (const inp of quiz.querySelectorAll('input:checked'))
        for (const part of inp.value.split(',')) { const [k, v] = part.split(':'); score[k] = (score[k] || 0) + Number(v); }
      const ranked = ORDER.filter(k => score[k]).sort((a, b) => score[b] - score[a] || ORDER.indexOf(a) - ORDER.indexOf(b));
      const top = ranked[0] || 'boundary-surveys', second = ranked[1];
      const [name, why, link] = INFO[top];
      document.getElementById('rname').textContent = name;
      document.getElementById('rwhy').textContent = why;
      const also = document.getElementById('ralso');
      if (second && score[second] >= 2) { also.textContent = `You may also need: ${INFO[second][0].toLowerCase()}. We can carry out both together.`; also.hidden = false; } else also.hidden = true;
      document.getElementById('rcontact').href = `contact.html?service=${encodeURIComponent(top)}`;
      document.getElementById('rlink').href = link;
      document.getElementById('rlink').textContent = `More about ${name.toLowerCase()}`;
      steps.forEach(s => s.classList.remove('on')); back.hidden = next.hidden = submit.hidden = true;
      prog.textContent = 'Your result'; res.hidden = false; res.focus();
    });
    document.getElementById('qrestart').addEventListener('click', () => {
      quiz.reset(); res.hidden = true; i = 0; show(); steps[0].querySelector('input').focus();
    });
    show();
  }

  // Testimonials: shorten long reviews with a Read more button
  const rvs = document.querySelectorAll('.rv');
  if (rvs.length) {
    document.documentElement.classList.add('js');
    rvs.forEach(q => {
      const btn = q.nextElementSibling;
      q.classList.add('cut');
      if (q.scrollHeight <= q.clientHeight + 2) { q.classList.remove('cut'); return; }
      btn.hidden = false;
      btn.addEventListener('click', () => {
        const open = q.classList.toggle('cut') === false;
        btn.textContent = open ? 'Show less' : 'Read more';
        btn.setAttribute('aria-expanded', String(open));
      });
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  // Contact form: opens the visitor's email app with the enquiry filled in.
  // To receive enquiries without the email app, see README.md (Formspree option).
  const form = document.getElementById('cform');
  if (form) {
    const sel = document.getElementById('f-svc');
    try { const s = new URLSearchParams(location.search).get('service'); if (s && sel.querySelector(`option[value="${CSS.escape(s)}"]`)) sel.value = s; } catch (e) {}
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (document.getElementById('f-hp').value) return; // spam trap: real visitors never fill this
      const v = id => document.getElementById(id).value.trim();
      const need = ['f-name', 'f-email', 'f-msg'];
      let bad = false;
      for (const id of need) {
        const el = document.getElementById(id);
        const wrong = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim()));
        el.setAttribute('aria-invalid', String(wrong)); if (wrong) bad = true;
      }
      document.getElementById('ferr').hidden = !bad;
      if (bad) return;
      const svc = sel.options[sel.selectedIndex].text;
      const body = `Name: ${v('f-name')}\nOrganisation: ${v('f-org')}\nEmail: ${v('f-email')}\nPhone: ${v('f-phone')}\nService: ${sel.value ? svc : ''}\nSite location: ${v('f-loc')}\n\n${v('f-msg')}`;
      const url = `mailto:contact@geoenvsol.co.uk?subject=${encodeURIComponent('Survey enquiry' + (sel.value ? ': ' + svc : ''))}&body=${encodeURIComponent(body)}`;
      document.getElementById('fok').hidden = false;
      try { window.location.href = url; } catch (err) {}
    });
  }
}
