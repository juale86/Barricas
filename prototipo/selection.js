/* Mi selección: la carta suma botellas, el filtro por ocasión oculta filas y el formulario
   arma el mensaje de WhatsApp en el campo oculto "text" (el form envía por GET a wa.me).
   Todo vive en el navegador (localStorage). */
(() => {
  const KEY = 'barricas-seleccion';
  const ORDER_KEY = 'barricas-pedido';     /* { id, sent }: the order number, kept until a new order starts */
  const CLIENT_KEY = 'barricas-cliente';   /* { nombre, barrio, entrega, edad }: saved the first time the form is sent */
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let cart = load(KEY) || {};
  const save = () => store(KEY, cart);

  /* order number: 6 random characters without look-alikes (no 0/O, 1/I/L), e.g. K7M2QX: about a billion
     combinations, short enough to read out on the phone */
  const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  const newId = () => {
    const r = new Uint8Array(6);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(r) : r.forEach((_, i) => { r[i] = Math.random() * 256; });
    return [...r].map(n => ABC[n % ABC.length]).join('');
  };
  let order = load(ORDER_KEY);
  if (!order || !order.id) { order = { id: newId(), sent: false }; store(ORDER_KEY, order); }
  /* a new order starts when the selection fills up again after being emptied, or is changed after a send */
  const freshOrder = () => { order = { id: newId(), sent: false }; store(ORDER_KEY, order); };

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
  let chosen = false;   /* the floating button shows only once a wine is chosen on this visit */
  const setQty = (wine, q) => {
    const wasEmpty = Object.keys(cart).length === 0;
    if (wasEmpty || order.sent) freshOrder();
    if (q > (cart[wine] || 0)) chosen = true;
    if (q <= 0) delete cart[wine]; else cart[wine] = q;
    save(); render();
  };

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
      `*Pedido:* #${order.id}`].join('\n');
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

  /* the customer's details, saved after the first send: the form comes filled and the floating button sends directly */
  let client = load(CLIENT_KEY);
  if (client) {
    nameIn.value = client.nombre || ''; barrioIn.value = client.barrio || '';
    if (edadIn) edadIn.checked = !!client.edad;
    const r = [...form.querySelectorAll('[data-wa-entrega]')].find(x => x.value === client.entrega);
    if (r) r.checked = true;
  }
  const saveClient = () => {
    client = { nombre: nameIn.value.trim(), barrio: barrioIn.value.trim(),
      entrega: (form.querySelector('[data-wa-entrega]:checked') || {}).value, edad: !!(edadIn && edadIn.checked) };
    store(CLIENT_KEY, client);
  };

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
    if (!chosen) { fab.hidden = true; fabTotal = total; return; }
    if (total > 0 && fab.hidden) {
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
    order.sent = true; store(ORDER_KEY, order);
    const url = `${form.action}?text=${encodeURIComponent(message())}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null; else location.href = url;   /* popup blocked: open it in this tab */
  };
  if (fab) {
    /* first order: the details aren't known yet, so the button takes you to the form (filled once);
       from the second order on, it opens WhatsApp directly with the saved name and barrio */
    fab.addEventListener('click', () => {
      if (client && client.nombre && client.barrio && client.edad) { openWhatsApp(); return; }
      const status = form.querySelector('[data-form-status]');
      if (status) status.textContent = 'Completá tus datos una sola vez: la próxima el pedido sale directo.';
      form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      const first = [nameIn, barrioIn, edadIn].find(el => el && (el.type === 'checkbox' ? !el.checked : !el.value.trim())) || nameIn;
      setTimeout(() => first.focus({ preventScroll: true }), 450);
    });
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
    saveClient();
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
