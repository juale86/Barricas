/* Mi selección: la carta suma botellas, el filtro por ocasión oculta filas y el formulario
   arma el mensaje de WhatsApp en el campo oculto "text" (el form envía por GET a wa.me).
   Todo vive en el navegador (localStorage). */
(() => {
  const KEY = 'barricas-seleccion';
  const ORDER = 'BRC-' + String(Math.floor(Math.random() * 9000) + 1000);
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { cart = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };

  const rows = [...document.querySelectorAll('.wine-list > li[data-wine]')];
  const list = document.querySelector('[data-cart-list]');
  const empty = document.querySelector('[data-cart-empty]');
  const form = document.querySelector('#pedido form');
  const text = form.querySelector('[data-wa-text]');
  const nameIn = form.querySelector('[data-wa-name]');
  const barrioIn = form.querySelector('[data-wa-barrio]');
  const notaIn = form.querySelector('[data-wa-nota]');
  const edadIn = form.querySelector('[data-wa-edad]');
  const count = document.querySelector('[data-cart-count]');
  const copyBtn = form.querySelector('[data-wa-copy]');
  const BRAND = 'Barricas'; /* nombre provisorio */
  /* the origin shown in the message: the row's description minus the grape and year, "Valle de Uco, Mendoza" */
  const origin = {};
  rows.forEach(li => { const d = li.querySelector('p'); if (d) origin[li.dataset.wine] = d.textContent.split(', ').slice(1).join(', '); });

  const btn = (label, aria, cls = 'btn btn--secondary') => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = label;
    if (aria) b.setAttribute('aria-label', aria);
    return b;
  };
  const setQty = (wine, q) => { if (q <= 0) delete cart[wine]; else cart[wine] = q; save(); render(); };

  /* the control at the end of each row: "Agregar", or − n + once added */
  rows.forEach(li => {
    const wine = li.dataset.wine;
    const slot = li.querySelector('.rows__value');
    const ctl = document.createElement('span');
    ctl.className = 'qty';
    slot.append(ctl);
    li._draw = () => {
      ctl.replaceChildren();
      if (li.hasAttribute('data-soldout')) return;
      const q = cart[wine] || 0;
      ctl.classList.toggle('qty--on', q > 0);
      if (!q) {
        const add = btn('Agregar', `Agregar ${wine} a mi selección`, 'btn-add');
        add.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M1.5 6h9"/></svg>');
        add.addEventListener('click', () => setQty(wine, 1));
        ctl.append(add);
        return;
      }
      const minus = btn('−', `Quitar una botella de ${wine}`, '');
      const plus = btn('+', `Sumar una botella de ${wine}`, '');
      const n = document.createElement('span');
      n.className = 'qty__n'; n.textContent = q; n.setAttribute('aria-live', 'polite');
      minus.addEventListener('click', () => setQty(wine, q - 1));
      plus.addEventListener('click', () => setQty(wine, q + 1));
      ctl.append(minus, n, plus);
    };
  });

  const message = () => {
    const items = Object.entries(cart);
    const entrega = (form.querySelector('[data-wa-entrega]:checked') || {}).value || 'Envío a domicilio';
    const nota = notaIn.value.trim();
    const lines = items.length
      ? [`¡Hola! Quisiera consultar precio y disponibilidad para este pedido en *${BRAND}*:`, '',
         '*Botellas seleccionadas:*', ...items.map(([w, q]) => `• ${q}x ${w}${origin[w] ? ` (${origin[w]})` : ''}`)]
      : [`¡Hola! Quisiera hacer una consulta sobre los vinos de *${BRAND}*.`];
    const barrio = barrioIn.value.trim(), nombre = nameIn.value.trim();
    /* the floating button sends before the form is filled: empty fields are left out, never sent blank */
    return [...lines, '', `*Entrega:* ${entrega}`, ...(barrio ? [`*Barrio:* ${barrio}`] : []),
      ...(nombre ? [`*Nombre:* ${nombre}`] : []), ...(nota ? [`*Aclaración:* ${nota}`] : []),
      ...(edadIn && edadIn.checked ? ['*Mayor de 18:* Sí'] : []),
      `*Pedido:* #${ORDER}`].join('\n');
  };

  function render() {
    rows.forEach(li => li._draw());
    const items = Object.entries(cart);
    empty.hidden = items.length > 0;
    list.hidden = items.length === 0;
    const total = items.reduce((n, [, q]) => n + q, 0);
    count.hidden = total === 0;
    count.textContent = total === 1 ? '1 botella en tu selección' : `${total} botellas en tu selección`;
    list.replaceChildren(...items.map(([w, q]) => {
      const li = document.createElement('li');
      li.innerHTML = '<span class="rows__name"></span><span class="rows__value"></span>';
      li.firstChild.textContent = w;
      li.lastChild.textContent = q === 1 ? '1 botella' : `${q} botellas`;
      return li;
    }));
    text.value = message();
    fabUpdate(total);
  }

  form.addEventListener('input', () => { text.value = message(); });
  form.addEventListener('change', () => { text.value = message(); });

  /* the floating WhatsApp button: appears with the first bottle, bumps on each change, hides while the
     order form's own button is on screen, and opens WhatsApp with the selection in one tap */
  const fab = document.querySelector('[data-wa-fab]');
  let fabTotal = 0;
  function fabUpdate(total) {
    if (!fab) return;
    const label = total === 1 ? '1 botella' : `${total} botellas`;
    fab.setAttribute('aria-label', `Enviar mi selección por WhatsApp (${label})`);
    if (total > 0 && fabTotal === 0) {
      fab.hidden = false;
      fab.classList.remove('is-in'); void fab.offsetWidth; fab.classList.add('is-in');
    } else if (total > 0 && total !== fabTotal) {
      fab.classList.remove('is-bump'); void fab.offsetWidth; fab.classList.add('is-bump');
    } else if (total === 0) {
      fab.hidden = true; fab.classList.remove('is-in', 'is-bump');
    }
    fabTotal = total;
  }
  const openWhatsApp = () => {
    const url = `${form.action}?text=${encodeURIComponent(message())}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null; else location.href = url;   /* popup blocked: open it in this tab */
  };
  if (fab) {
    fab.addEventListener('click', openWhatsApp);
    fab.addEventListener('animationend', () => fab.classList.remove('is-in', 'is-bump'));
    const submitBtn = form.querySelector('[type="submit"]');
    if ('IntersectionObserver' in window && submitBtn) {
      new IntersectionObserver(([en]) => fab.classList.toggle('is-away', en.isIntersecting)).observe(submitBtn);
    }
  }

  /* "Enviar por WhatsApp": system.js validates first and cancels the submit if a field fails; when it
     passes, the link carries only the message (no entrega-ui param), encoded with %20, never "+" */
  form.addEventListener('submit', e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    openWhatsApp();
  });

  /* "Copiar pedido": the same message, for WhatsApp Web or another phone */
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(message()); copyBtn.textContent = 'Pedido copiado'; }
    catch { copyBtn.textContent = 'No se pudo copiar'; }
    setTimeout(() => { copyBtn.textContent = 'Copiar pedido'; }, 2000);
  });

  /* the occasion filter: the chips in the carta and every link that names an occasion */
  const chips = [...document.querySelectorAll('[data-occ]')];
  const filter = occ => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.occ === occ)));
    rows.forEach(li => { li.hidden = occ !== 'todas' && !li.dataset.occList.split(' ').includes(occ); });
  };
  chips.forEach(c => c.addEventListener('click', () => filter(c.dataset.occ)));
  document.querySelectorAll('[data-occ-link]').forEach(a => a.addEventListener('click', () => filter(a.dataset.occLink)));

  render();
})();
