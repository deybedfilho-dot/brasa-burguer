'use strict';
/* Brasa Burguer – lógica do cardápio, carrinho e pedido por WhatsApp.
   Os dados ficam em config.js (lanchonete) e cardapio.js (itens). */

const IMG_DIR = 'img/';
const fmt = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Itens ordenados uma vez só (menor preço primeiro) e índice por id
const MENU_ORDENADO = [...MENU].sort((a, b) => a.price - b.price || a.id - b.id);
const POR_ID = new Map(MENU.map(i => [i.id, i]));

const state = { q: '', cat: 'Todos', cart: [] };

/* ===== Status aberto/fechado ===== */
const hh = t => String(t[0]).padStart(2, '0') + 'h' + (t[1] ? String(t[1]).padStart(2, '0') : '');
function isOpen() {
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
  return m >= CFG.open[0] * 60 + CFG.open[1] && m < CFG.close[0] * 60 + CFG.close[1];
}
function updateStatus() {
  const open = isOpen(), el = $('#status'), note = $('#closedNote');
  el.className = 'status ' + (open ? 'open' : 'closed');
  el.textContent = open ? 'Aberto agora' : 'Fechado';
  note.hidden = open;
  note.textContent = `Estamos fechados agora. Atendemos ${CFG.dias.toLowerCase()}, das ${hh(CFG.open)} às ${hh(CFG.close)}. Você pode enviar o pedido e ele será respondido quando abrirmos.`;
}

/* ===== Cardápio ===== */
function itemHTML(i) {
  const btn = i.custom ? ` role="button" tabindex="0" aria-label="Personalizar ${i.name}"` : '';
  const tags = i.tags.map(t => `<span class="tag${t === 'Picante' ? ' hot' : ''}">${t}</span>`).join('');
  return `
    <article class="item">
      <div class="ph-box" data-id="${i.id}"${btn}>
        <div class="ph"><img src="${IMG_DIR}${i.img}" alt="${i.name}" width="800" height="600" loading="lazy" decoding="async"><div class="tags">${tags}</div></div>
      </div>
      <div class="info"><h3>${i.name}</h3><p>${i.desc}</p>
        <div class="row"><span class="price">${fmt(i.price)}</span><button class="add" data-id="${i.id}">Adicionar</button></div></div>
    </article>`;
}
function renderCats() {
  $('#cats').innerHTML = ['Todos', ...CATS]
    .map(c => `<button class="chip" data-cat="${c}" aria-pressed="${c === state.cat}">${c}</button>`).join('');
}
function renderGrid() {
  const q = norm(state.q);
  let html;
  if (q) {
    html = MENU_ORDENADO.filter(i => norm(i.name + ' ' + i.desc).includes(q)).map(itemHTML).join('');
  } else {
    const show = state.cat === 'Todos' ? CATS : [state.cat];
    html = show.map(c => {
      const list = MENU_ORDENADO.filter(i => i.cat === c);
      return `<h2 class="sec-title">${c}<small>${list.length} ${list.length === 1 ? 'item' : 'itens'}</small></h2>` + list.map(itemHTML).join('');
    }).join('');
  }
  $('#grid').innerHTML = html || '<p class="empty">Nada encontrado. Tente outro nome ou ingrediente.</p>';
}

/* ===== Overlay / Modal / Carrinho (gaveta) ===== */
const overlay = $('#overlay'), modal = $('#modal'), drawer = $('#drawer');
function showOverlay(on) {
  overlay.classList.toggle('show', on);
  document.body.style.overflow = on ? 'hidden' : '';
}
function closeAll() {
  modal.classList.remove('show');
  drawer.classList.remove('show');
  drawer.setAttribute('aria-hidden', 'true');
  showOverlay(false);
}
function openCart() {
  drawer.classList.add('show');
  drawer.setAttribute('aria-hidden', 'false');
  showOverlay(true);
}

const extrasMarcados = () => $$('[name=extra]:checked');
function openModal(item) {
  $('#mTitle').textContent = item.name;
  $('#mBody').innerHTML = `<img class="modal-img" src="${IMG_DIR}${item.img}" alt="${item.name}"><p class="modal-desc">${item.desc}</p>
    <fieldset><legend>Ponto da carne</legend>${PONTOS.map((p, k) => `<label class="opt"><span><input type="radio" name="ponto" value="${p}" ${k === 1 ? 'checked' : ''}>${p}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Extras</legend>${EXTRAS.map(x => `<label class="opt"><span><input type="checkbox" name="extra" value="${x.n}" data-p="${x.p}">${x.n}</span><small>+ ${fmt(x.p)}</small></label>`).join('')}</fieldset>
    <button class="btn-full" id="mAdd"></button>`;
  const precoFinal = () => item.price + extrasMarcados().reduce((s, e) => s + +e.dataset.p, 0);
  const atualizar = () => { $('#mAdd').textContent = `Adicionar • ${fmt(precoFinal())}`; };
  $('#mBody').onchange = atualizar;
  atualizar();
  $('#mAdd').onclick = () => {
    const ponto = $('[name=ponto]:checked').value;
    addToCart(item, [ponto, ...extrasMarcados().map(e => e.value)], precoFinal());
    closeAll();
  };
  modal.classList.add('show');
  showOverlay(true);
}

/* ===== Carrinho ===== */
function addToCart(item, opts, unit) {
  const key = item.id + '|' + opts.join(',');
  const found = state.cart.find(c => c.key === key);
  found ? found.qty++ : state.cart.push({ key, name: item.name, opts, unit, qty: 1 });
  renderCart();
  const b = $('#openCart');
  b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); // reinicia a animação
}
function totals() {
  const sub = state.cart.reduce((s, c) => s + c.unit * c.qty, 0);
  const entrega = $('[name=tipo]:checked').value === 'Entrega';
  const fee = entrega && sub ? CFG.fee : 0;
  return { sub, fee, total: sub + fee, entrega };
}
function renderCart() {
  $('#count').textContent = state.cart.reduce((s, c) => s + c.qty, 0);
  $('#lines').innerHTML = state.cart.length ? state.cart.map((c, i) => `
    <div class="line"><b>${c.name}</b><span class="lp">${fmt(c.unit * c.qty)}</span>
      ${c.opts.length ? `<small>${c.opts.join(' · ')}</small>` : ''}
      <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Diminuir">−</button><span>${c.qty}</span><button data-q="1" data-i="${i}" aria-label="Aumentar">+</button><button class="rm" data-rm="${i}">Remover</button></div>
    </div>`).join('') : '<p class="empty">Seu carrinho está vazio.<br>Escolha um lanche no cardápio.</p>';
  const t = totals();
  $('#sub').textContent = fmt(t.sub);
  $('#fee').textContent = t.entrega ? fmt(t.fee) : 'Grátis (retirada)';
  $('#tot').textContent = fmt(t.total);
  $('#endBox').hidden = !t.entrega;
  $('#eta').textContent = t.entrega ? '🛵 Previsão de entrega: ' + CFG.tempoEntrega : '🏪 Retirada em: ' + CFG.tempoRetirada;
}

/* ===== Pedido via WhatsApp ===== */
const SAVE_KEY = 'brasa_cliente';
const CAMPOS = ['nome', 'rua', 'bairro', 'comp'];
const num = v => parseFloat(String(v).replace(/[^\d,.]/g, '').replace(',', '.'));
function loadCliente() {
  try {
    const c = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (c) CAMPOS.forEach(k => { $('#' + k).value = c[k] || ''; });
  } catch (e) { /* sem armazenamento: segue sem preencher */ }
}
function saveCliente() {
  try {
    if ($('#lembrar').checked) localStorage.setItem(SAVE_KEY, JSON.stringify(Object.fromEntries(CAMPOS.map(k => [k, $('#' + k).value.trim()]))));
    else localStorage.removeItem(SAVE_KEY);
  } catch (e) { /* ignora */ }
}
function sendOrder() {
  const hint = $('#hint');
  hint.className = 'hint';
  $$('.err').forEach(e => e.classList.remove('err'));
  const fail = (el, msg) => { hint.textContent = msg; if (el) { el.classList.add('err'); el.focus(); } return false; };
  const t = totals();
  const [nome, rua, bairro, comp] = CAMPOS.map(k => $('#' + k).value.trim());
  const pag = $('#pag').value, semTroco = $('#semTroco').checked, trocoTxt = $('#troco').value.trim();
  if (!state.cart.length) return fail(null, 'Adicione ao menos um item.');
  if (!nome) return fail($('#nome'), 'Informe seu nome.');
  if (t.entrega && !rua) return fail($('#rua'), 'Informe a rua e o número.');
  if (t.entrega && !bairro) return fail($('#bairro'), 'Informe o bairro.');
  let trocoMsg = '';
  if (pag === 'Dinheiro') {
    if (semTroco) trocoMsg = ' (não precisa de troco)';
    else {
      const v = num(trocoTxt);
      if (!trocoTxt || isNaN(v)) return fail($('#troco'), 'Informe para quanto precisa de troco ou marque "Não preciso de troco".');
      if (v < t.total) return fail($('#troco'), 'O valor do troco precisa ser igual ou maior que o total (' + fmt(t.total) + ').');
      trocoMsg = ` (troco para ${fmt(v)})`;
    }
  }
  hint.textContent = '';
  const n = String(Math.floor(Math.random() * 9000) + 1000);
  const quando = new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const obs = $('#obs').value.trim();
  let m = `*🔥 Novo pedido #${n} – ${CFG.nome}*\n_${quando}_\n\n*Itens*\n`;
  state.cart.forEach(c => { m += `• ${c.qty}x ${c.name} – ${fmt(c.unit * c.qty)}\n${c.opts.length ? `   _${c.opts.join(', ')}_\n` : ''}`; });
  m += `\nSubtotal: ${fmt(t.sub)}\nEntrega: ${t.entrega ? fmt(t.fee) : 'Grátis (retirada)'}\n*Total: ${fmt(t.total)}*\n\n`;
  m += `*Cliente:* ${nome}\n*Tipo:* ${t.entrega ? 'Entrega' : 'Retirada no balcão'}\n`;
  if (t.entrega) { m += `*Endereço:* ${rua} – ${bairro}\n`; if (comp) m += `*Complemento:* ${comp}\n`; }
  m += `*Pagamento:* ${pag}${trocoMsg}\n`;
  m += `*Previsão:* ${t.entrega ? CFG.tempoEntrega : CFG.tempoRetirada}\n`;
  if (obs) m += `*Obs.:* ${obs}\n`;
  saveCliente();
  window.open(`https://wa.me/${CFG.whats}?text=${encodeURIComponent(m)}`, '_blank', 'noopener');
  hint.className = 'hint ok';
  hint.textContent = `Pedido #${n} pronto! Confirme o envio no WhatsApp. Se não abriu, toque de novo.`;
}

/* ===== Eventos ===== */
document.addEventListener('click', e => {
  const t = e.target;
  const idEl = t.closest('[data-id]');
  if (idEl) {
    const item = POR_ID.get(+idEl.dataset.id);
    if (item.custom) openModal(item);
    else if (t.closest('.add')) addToCart(item, [], item.price);
  }
  if (t.dataset.q) {
    const c = state.cart[+t.dataset.i];
    c.qty += +t.dataset.q;
    if (c.qty < 1) state.cart.splice(+t.dataset.i, 1);
    renderCart();
  }
  if (t.dataset.rm !== undefined) { state.cart.splice(+t.dataset.rm, 1); renderCart(); }
  if (t.hasAttribute('data-close') || t === overlay) closeAll();
  const chip = t.closest('[data-cat]');
  if (chip) { state.cat = chip.dataset.cat; state.q = ''; $('#q').value = ''; renderCats(); renderGrid(); }
});
$('#openCart').onclick = openCart;
$('#q').oninput = e => { state.q = e.target.value; renderGrid(); };
$('#form').addEventListener('submit', e => e.preventDefault());
$('#form').onchange = () => {
  $('#trocoBox').hidden = $('#pag').value !== 'Dinheiro';
  $('#troco').disabled = $('#semTroco').checked;
  renderCart();
};
$('#form').oninput = e => e.target.classList.remove('err');
$('#send').onclick = sendOrder;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAll();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('ph-box')) { e.preventDefault(); e.target.click(); }
});
// Logo do topo: volta ao início sem mexer no carrinho nem nas escolhas
$('a.logo').addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

/* ===== Início ===== */
document.title = CFG.nome + ' – Cardápio digital | Sabor que incendeia!';
$('#fNome').textContent = CFG.nome;
$('#fAddr').textContent = CFG.endereco;
$('#fHours').textContent = `${CFG.dias}, das ${hh(CFG.open)} às ${hh(CFG.close)}`;
$('#fInsta').href = `https://instagram.com/${CFG.instagram}`;
$('#fInsta').textContent = `Instagram @${CFG.instagram}`;
$('#waLink').href = `https://wa.me/${CFG.whats}`;
loadCliente();
updateStatus();
setInterval(updateStatus, 60000);
renderCats();
renderGrid();
renderCart();
