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
