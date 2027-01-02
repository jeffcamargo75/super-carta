// Tela e partida, iguais em todos os temas. Cada tema chama jogo({...}) com o que é só dele: veja paises/index.html.
// Campos: nome, MESA, GAME, ATTR, IN, GLOBE, img(carta), fan (códigos das 3 cartas da abertura) e, se precisar, tag(carta), long(nome), decidiu(atributo).
function jogo(T) {
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const HUE = { 1: "#15803d", 2: "#b4234a", 3: "#1d4ed8", 4: "#6d3fc0", 5: "#a8500a", 6: "#8a5a00", 7: "#c2331f", 8: "#0b7285" };
const BACK = `<div class="card back"><svg role="img" aria-label="Carta virada" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 200"><g transform="translate(108 100) scale(1)" stroke="#0d1645" stroke-width="7" stroke-linejoin="round"><rect x="-52" y="-74" width="104" height="148" rx="14" fill="#ff8a1f" transform="rotate(-24) translate(-20 4)"/><rect x="-52" y="-74" width="104" height="148" rx="14" fill="#fff" transform="rotate(-7) translate(-6 0)"/><rect x="-52" y="-74" width="104" height="148" rx="14" fill="#ffd23f" transform="rotate(11) translate(10 2)"/><path d="M10.0 -66.0L27.0 -23.5L72.8 -20.4L37.6 9.0L48.8 53.4L10.0 29.0L-28.8 53.4L-17.6 9.0L-52.8 -20.4L-7.0 -23.5Z" fill="#fff" transform="rotate(11)"/></g></svg></div>`;
const load = (st, k) => { try { return JSON.parse(st().getItem(k)); } catch { return null; } };
const save = (st, k, v) => { try { v == null ? st().removeItem(k) : st().setItem(k, JSON.stringify(v)); } catch {} };
const tab = () => sessionStorage, dev = () => localStorage;
const rid = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
const gid = load(dev, "aparelho") || rid(); save(dev, "aparelho", gid); // quem reabre o link volta para a mesma cadeira
const invite = () => location.href.split("#")[0];
const MESA = T.MESA, GAME = T.GAME; // mesa fixa do tema: todo mundo que toca em "Jogar online" senta nela
const tid = rid(); // identifica esta aba no sorteio de quem distribui as cartas

// Com duas pessoas jogando, a mesa fica trancada para as outras. Estes prazos evitam que ela fique presa:
const KEEP = 120000;     // quem caiu ou fechou a página tem este tempo para voltar antes de o lugar ser liberado
const REMATCH = 60000;   // depois do fim, tempo para os dois pedirem outra partida
const IDLE = 600000;     // partida sem nenhuma jogada
const WAIT = 900000;     // espera sozinho na mesa
const HEAR = 1500;       // ao chegar, escuta a mesa antes de distribuir cartas, para não atropelar uma partida

let room = null, peers = [], online = false, onlineAt = 0, opening = 0;
let role = null;      // "solo", "table" (sentado, esperando), "busy" (mesa trancada, olhando), "host" ou "guest"
let S = null;         // estado da partida; quem criou é quem decide
let J = null;         // pedidos de quem entrou: {id, key, gid, name, no, r, a, ok, again}
let ready = false, timer = 0, timerKey = "", lost = false, lostT = 0, leaving = false, flipped = "";
let free = false, kin = false, released = false, note = "", lastAt = 0, startAt = 0, missAt = 0, full = false, met = false, wasLocked = false;

const me = () => role === "guest" ? 1 : 0;
const nick = () => $("nick").value.trim().slice(0, 20) || "Jogador";
const names = () => [S.hname, S.gname].map(n => String(n || "Jogador").slice(0, 20));
const same = (a, b) => { const f = x => String(x || "").trim().toLowerCase(); return f(a) === f(b) && f(a) !== "jogador"; };

function cardHtml(i, o = {}) {
  const c = CARDS[i], [code, , name, v] = c;
  if (o.flip) return `<div class="turn">${cardHtml(i, { ...o, flip: false })}${BACK.replace("<div", `<div aria-hidden="true"`)}</div>`;
  if (i === SUPER) return `<article class="card super"><img src="../logo.svg" alt="Supercarta"></article>`;
  return `<article class="card" style="--g:${HUE[code[0]]}"><header><b>${code}</b>${T.tag ? `<span>${T.tag(c)}</span>` : ""}</header><div class="flag"><img src="${T.img(c)}" alt=""></div><h3${T.long?.(name) ? ' class="long"' : ""}>${name}</h3>${T.ATTR.map(([l, f], a) => {
    const t = o.pick ? "button" : "div";
    return `<${t} class="row ${o.a === a ? (o.win ? "win" : "on") : ""}" ${o.pick ? `id="a${a}" data-a="${a}"` : ""}><span>${l}</span><b>${f(v[a])}</b></${t}>`; }).join("")}</article>`;
}

// Barras de vida: verde para quem tem mais cartas, vermelho para quem tem menos, amarelo no empate.
let bars = [50, 50];
function life(k) {
  const a = S.d[k].length, b = S.d[1 - k].length;
  return `<div class="life" aria-hidden="true"><div data-k="${k}" style="width:${bars[k]}%;--c:${a > b ? "#2fd673" : a < b ? "#ff3b30" : "#ffd23f"}"></div></div>`;
}
function fillBars() {
  const els = document.querySelectorAll(".life div");
  if (!els.length) return;
  els[0].offsetWidth; // fixa a largura antiga para a mudança aparecer animada
  bars = S.d.map(d => 100 * d.length / CARDS.length);
  for (const e of els) e.style.width = bars[+e.dataset.k] + "%";
}

// ---- rede: cada jogador publica o próprio estado inteiro na presença da mesa
const playing = () => role === "host" || role === "guest";
const onlineRole = () => playing() || role === "table" || role === "busy";
const locked = () => playing() && !!S && !released && !(missAt && (!met || Date.now() - missAt > KEEP));
const established = () => Date.now() - startAt > 15000;
const state = () => ({
  t: onlineRole() && !released ? { tid, gid, name: nick(), mode: $("mode").value, mAt: load(dev, "duracaoEm") || 0, role, key: S?.key, pair: S ? [S.hgid, S.gid] : null, who: S ? names() : null, lock: locked(), full, est: established() } : null,
  g: role === "host" && !released ? S : null, j: role === "guest" && !released ? J : null });
function publish() {
  const g = role === "busy" ? { role: "table" } : role ? { role, S, J, em: Date.now() } : null;
  save(tab, GAME, g);
  if (role !== "solo") save(dev, GAME, playing() ? g : null); // quem fecha a página volta para a mesma partida
  room?.presence(state);
}
async function open() {
  const n = ++opening; online = false; peers = [];
  const r = await connect(MESA, ps => { if (n === opening) { peers = ps; onPeers(); } }, up => {
    if (n !== opening || up === online) return;
    online = up; if (up) { onlineAt = Date.now(); setTimeout(() => { if (n === opening) onPeers(); }, HEAR + 50); }
    draw(); });
  if (n !== opening) return r.close();
  room = r; publish();
}
function shut(bye) { opening++; room?.close(bye); room = null; peers = []; online = false; }
const valid = g => g && typeof g === "object" && typeof g.id === "string" && typeof g.key === "string" && ["pick", "show", "end"].includes(g.p) &&
  (Array.isArray(g.d) && g.d.length === 2 && g.d.every(Array.isArray) && Array.isArray(g.pot) && (g.t === 0 || g.t === 1) &&
   [...g.d.flat(), ...g.pot].every(c => Number.isInteger(c) && c >= 0 && c < CARDS.length) && (g.p === "end" || (g.d[0].length && g.d[1].length)) && (g.p !== "show" || ((g.a >= 0 && g.a < T.ATTR.length && Number.isInteger(g.a)) || g.d.some(d => d[0] === SUPER))));

const str = (v, n) => String(v ?? "").slice(0, n);
const sit = key => start("guest", null, { id: MESA, key, gid, name: nick(), no: null, r: null, a: null, ok: null, again: null });
const toTable = why => start("table", null, null, why);
const toBusy = () => { free = kin = false; start("busy", null, null); };
function onPeers() {
  if (!onlineRole() || released) return;
  const now = Date.now(), seats = peers.map(p => p.t).filter(t => t && typeof t.tid === "string");
  const games = peers.map(p => p.g).filter(g => valid(g) && g.id === MESA);
  if (playing()) {
    if (S) {
      if (S.p === "end" ? now - lastAt > REMATCH : now - lastAt > IDLE) return S.p === "end" ? release() : stop("A partida foi encerrada porque ficou 10 minutos sem jogadas.");
      if (peers.some(p => p.bye === S.key)) return S.p === "end" ? release() : toTable(`${names()[1 - me()]} saiu da partida.`);
      // Duas partidas na mesma mesa (todos entraram ao mesmo tempo, ou alguém voltou tarde): fica a completa e mais antiga.
      const score = (f, e) => (f ? 2 : 0) + (e ? 1 : 0), mine = score(full, established());
      const rival = seats.find(t => t.lock && t.key !== S.key && (score(t.full, t.est) > mine || (score(t.full, t.est) === mine && t.key < S.key)));
      if (rival) return rival.pair?.[1] === gid ? sit(rival.key) : toBusy();
    }
    role === "host" ? hostPeers(seats) : guestPeers(seats, games);
    const l = locked();
    if (playing() && S && l !== wasLocked) { wasLocked = l; publish(); draw(); }
    return;
  }
  const own = games.find(g => g.gid === gid);
  if (own) return sit(own.key); // este aparelho já faz parte da partida
  const lock = seats.some(t => t.lock && !(t.pair || []).includes(gid));
  if (role === "busy") {
    if (seats.some(t => t.lock && Array.isArray(t.who) && t.who.some(n => same(n, nick())))) kin = true;
    if (!lock && kin) return toTable(); // o outro da partida reconheceu esta pessoa e está esperando na mesa
    if (free === lock) { free = !lock; draw(); }
    return;
  }
  if (lock) return toBusy();
  if (now - lastAt > WAIT) return stop("Você saiu da mesa porque ninguém entrou em 15 minutos. Toque em Jogar online para voltar.");
  // Dois sentados sem partida: a aba de menor número distribui as cartas, e a outra a encontra pronta.
  const o = seats.filter(t => t.role === "table").sort((a, b) => a.tid < b.tid ? -1 : 1)[0];
  if (!o || tid > o.tid || !online || now - onlineAt < HEAR || seats.some(t => t.lock)) return;
  const mode = (Number(o.mAt) || 0) > (load(dev, "duracaoEm") || 0) ? o.mode : $("mode").value;
  start("host", deal({ id: MESA, key: rid(), mode: mode === "full" ? "full" : "quick", hname: nick(), hgid: gid, gname: str(o.name, 20), gid: str(o.gid, 40) }), null);
}
const waiting = t => t.role === "table" || t.role === "busy";
function hostPeers(seats) {
  const j = peers.map(p => p.j).find(j => j && j.key === S.key && j.gid === S.gid);
  seen(!!j);
  if (!j && lost) {
    // A mesma pessoa em outro aparelho, reconhecida pelo nome, continua a partida.
    const other = seats.find(t => waiting(t) && t.gid !== S.hgid && same(t.name, S.gname));
    if (other && other.gid !== S.gid) return set({ ...S, gid: str(other.gid, 40), gname: str(other.name, 20) });
    if (!locked() && seats.some(t => t.role === "table" && t.gid !== S.gid)) return toTable(`${names()[1]} não voltou.`);
  }
  if (j && j.no === S.no) {
    if (S.p === "pick" && j.r === S.r && j.a !== null) set(pick(S, 1, j.a));
    else if (S.p === "show" && j.ok === S.r && ready) advance();
    else if (S.p === "end" && j.again === S.no) set(deal(S));
  }
}
function guestPeers(seats, games) {
  const g = games.find(g => g.key === J.key);
  if (!g && !S) return toTable();
  if (g && g.gid !== gid) return toBusy(); // a cadeira passou para outro aparelho
  seen(!!g);
  if (!g && lost && seats.some(t => (waiting(t) && (t.gid === S.hgid || same(t.name, S.hname))) || (t.role === "table" && !locked()))) return toTable(`${names()[0]} não voltou.`);
  if (g && JSON.stringify(g) !== JSON.stringify(S)) { if (!S || S.r !== g.r || S.no !== g.no) ready = false; S = g; lastAt = Date.now(); publish(); draw(); }
}
function seen(ok) {
  full = ok;
  if (ok) { met = true; missAt = 0; clearTimeout(lostT); lostT = 0; if (lost) { lost = false; draw(); } }
  else if (!lost && !lostT) lostT = setTimeout(() => { lostT = 0; if (playing() && !released) { lost = true; missAt = Date.now(); draw(); } }, 5000);
}
// Fim de partida sem revanche: libera a mesa, mas deixa o resultado na tela.
function release() { const again = J && J.again === S.no; shut(S.key); clearTimeout(lostT); lostT = 0; lost = false; released = true; save(tab, GAME, null); save(dev, GAME, null); if (again) go(); else draw(); }
function stop(why) { leave(true); note = why; $("nota").textContent = why; }
// ---- partida
function set(n) { if (n === S) return; if (n.r !== S.r || n.no !== S.no) ready = false; S = n; lastAt = Date.now(); publish(); draw(); plan(); }
function advance() { set(next(S)); }
function plan() {
  const key = [S.no, S.r, S.p].join();
  if (key === timerKey) return;
  clearTimeout(timer); timerKey = key;
  if (role === "solo" && S.p === "pick" && S.t === 1) timer = setTimeout(() => set(pick(S, 1, botPick(S.d[1][0]))), 1300);
  // no jogo online, a rodada segue sozinha depois de 12 s se alguém não tocar em Continuar
  if (role === "host" && S.p === "show") timer = setTimeout(advance, 12000);
}
function choose(a) {
  if (S.p !== "pick" || S.t !== me()) return;
  if (role === "guest") { J = { ...J, no: S.no, r: S.r, a }; publish(); draw(); } else set(pick(S, 0, a));
}
function go() {
  if (S.p === "show") {
    if (role === "solo") return advance();
    ready = true;
    if (role === "guest") { J = { ...J, no: S.no, ok: S.r }; publish(); }
    draw(); if (role === "host") onPeers();
  } else if (released) { start("table", null, null); open(); // a mesa já foi liberada: senta de novo, se ninguém sentou antes
  } else if (S.p === "end") {
    if (role === "guest") { J = { ...J, no: S.no, again: S.no, a: null, ok: null }; publish(); draw(); } else set(deal(S));
  }
}
function start(r, s, j, why = "") { clearTimeout(timer); reset(); role = r; S = s; J = j; note = why; save(dev, "nome", nick()); publish(); draw(); if (S) plan(); scrollTo(0, 0); }
function reset() { clearTimeout(lostT); lostT = missAt = 0; ready = lost = leaving = released = full = met = wasLocked = false; timerKey = ""; lastAt = startAt = Date.now(); note = ""; $("nota").textContent = ""; }
function leave(quiet) { shut(!quiet && playing() && S ? S.key : null); clearTimeout(timer); reset(); const was = role; role = S = J = null; save(tab, GAME, null); if (was !== "solo") save(dev, GAME, null); draw(); }
function solo() { start("solo", deal({ id: rid(), key: rid(), mode: $("mode").value, hname: nick(), gname: "Computador" }), null); }

let endSeen = "", endAt = 0;
const count = () => Math.min(9, Math.max(0, 9 - Math.floor((Date.now() - endAt) / 1000)));
setInterval(() => { const c = $("cd"); if (c) c.textContent = count(); }, 250);
function draw() {
  $("home").hidden = !!role; $("game").hidden = !role;
  if (!role) return;
  const foc = document.activeElement?.id;
  const quit = `<button class="ghost" id="quit">${leaving ? "Sair mesmo?" : "Sair"}</button>`;
  let h;
  if (!S) {
    const text = encodeURIComponent(`Bora jogar Super Carta ${T.nome}? Estou te esperando na mesa: ${invite()}`);
    const busy = role === "busy" && online;
    const box = !busy ? `<a class="btn" id="wa" target="_blank" rel="noopener" href="https://wa.me/?text=${text}">Chamar no WhatsApp</a><button class="alt" id="copy">Copiar link</button>`
      : free ? `<button id="enter">Entrar</button>` : `<a class="btn" href="../" style="background:var(--coral);color:#2b0a05">Escolher outro tema</a><button class="alt" id="bot">Jogar contra o computador</button>`;
    h = `<div class="bar"><span></span>${quit}</div><div class="end wait">${T.GLOBE}${note ? `<p class="warn" role="status">${esc(note)}</p>` : ""}<h2>${!online ? "Conectando…" : busy ? (free ? "O tema ficou livre" : "Tema ocupado") : "Esperando a outra pessoa"}</h2><p>${busy ? (free ? "Toque em Entrar para sentar à mesa." : `Duas pessoas estão jogando ${T.nome} agora. Escolha outro tema ou espere aqui: esta tela avisa quando ficar livre.`) : "A partida começa sozinha quando os dois estiverem com o jogo aberto nesta tela."}</p><div class="box">${box}</div>${busy ? "" : "<p>O link é sempre o mesmo. Vale salvar nos favoritos.</p>"}</div>`;
  } else {
    const m = me(), o = 1 - m, n = names(), pot = S.pot.length;
    const warn = role !== "solo" && !released && !online ? `<p class="warn">Sua conexão caiu. Reconectando…</p>` : lost ? `<p class="warn">${esc(n[o])} saiu da tela ou perdeu a conexão. ${S.p === "end" ? "" : locked() ? "O lugar fica guardado por 2 minutos." : "A partida continua se voltar antes de outra pessoa entrar."}</p>` : "";
    if (S.p === "end") {
      const asked = role === "guest" && !released && J.again === S.no;
      const won = S.w === m, tie = S.w < 0, isNew = endSeen !== S.id + S.no, out = !S.d[0].length || !S.d[1].length;
      if (isNew) { endSeen = S.id + S.no; endAt = Date.now() + 2000; }
      const bar = k => `<div class="side"><div class="who"><span>${k === m ? "Você" : esc(n[o])}</span><b>${S.d[k].length}</b></div>${life(k)}</div>`;
      h = `<div class="rays ${tie ? "even" : won ? "won" : "gone"}" aria-hidden="true"></div><div class="bar"><span></span>${quit}</div>${warn}<div class="ko ${tie ? "even" : won ? "won" : "gone"} ${isNew ? "new" : ""}"><div class="call" aria-hidden="true">${out ? "K.O." : "Time over"}</div>
<div class="duo">${bar(m)}${bar(o)}</div><h2 role="status" ${tie ? "" : `lang="en"`}>${tie ? "Empate" : `<span>You</span> <span>${won ? "win!" : "lose!"}</span>`}</h2>
<p class="panel late">${tie ? "Os dois terminaram com o mesmo número de cartas." : `${won ? "Você" : esc(n[o])} venceu ${out ? "levando o baralho inteiro" : "por ter mais cartas no fim"}, em ${S.r} rodadas.`}</p>
${won || tie ? "" : `<p class="cont late">Continua? <b id="cd">${count()}</b></p>`}<button id="go" class="late" ${asked ? "disabled" : ""}>${asked ? "Começando…" : won || tie ? "Jogar de novo" : "Pedir revanche"}</button></div>`;
    } else {
      const show = S.p === "show", mine = S.t === m, sent = role === "guest" && !show && J.no === S.no && J.r === S.r && J.a !== null;
      const key = S.no + "." + S.r + show, flip = flipped !== key; flipped = key;
      const sup = show && S.d.some(d => d[0] === SUPER);
      const title = show ? (S.w < 0 ? "Empate" : S.w === m ? "Você levou a rodada" : esc(n[o]) + " levou a rodada") : sent ? "Comparando…" : mine ? "Sua vez, escolha um atributo" : `Vez de ${esc(n[o])}`;
      const sub = show ? (S.w < 0 ? `As cartas ficam na mesa. A próxima disputa também ${T.IN[S.a]}.` : sup ? (S.d[S.w][0] === SUPER ? `A Supercarta venceu e fica com ${S.w === m ? "você" : esc(n[o])}.` : `A carta ${CARDS[S.d[S.w][0]][0]} vence a Supercarta, que vai para ${S.w === m ? "o seu monte" : "o monte de " + esc(n[o])}.`) : S.tb != null ? `Desempate ${T.IN[S.a]}. Leva também as cartas acumuladas.` : (T.decidiu ? T.decidiu(S.a) : `${T.ATTR[S.a][0]} decidiu a rodada.`)) : pot ? `${pot} cartas acumuladas na mesa.` : `Rodada ${S.r}${S.mode === "quick" ? " de " + QUICK_ROUNDS : ""}`;
      h = `<div class="play"><div class="top"><div class="say" role="status"><h2>${title}</h2><p>${sub}</p></div>${quit}</div>${warn}
<div class="duo"><div class="side"><div class="who"><span>Você</span><b>${S.d[m].length}</b></div>${life(m)}${cardHtml(S.d[m][0], { pick: !show && mine && !sent, a: show ? S.a : -1, win: S.w === m, flip: flip && !show })}</div>
<div class="side"><div class="who"><span>${esc(n[o])}</span><b>${S.d[o].length}</b></div>${life(o)}${show ? cardHtml(S.d[o][0], { a: S.a, win: S.w === o, flip }) : BACK}</div></div>
<div class="foot">${show ? `<button id="go" ${ready ? "disabled" : ""}>${ready ? `Esperando ${esc(n[o])}…` : "Continuar"}</button>` : ""}</div></div>`;
    }
  }
  $("table").innerHTML = h;
  if (S && S.d) fillBars();
  if (foc) $(foc)?.focus({ preventScroll: true });
}

$("table").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.id === "quit") { if (leaving || !S || S.p === "end") leave(); else { leaving = true; draw(); setTimeout(() => { if (leaving) { leaving = false; draw(); } }, 3000); } }
  else if (b.id === "copy") navigator.clipboard.writeText(invite()).then(() => b.textContent = "Link copiado", () => prompt("Copie o link:", invite()));
  else if (b.id === "go") go();
  else if (b.id === "enter") start("table", null, null);
  else if (b.id === "bot") { shut(); solo(); }
  else if (b.dataset.a) choose(+b.dataset.a);
});
// Entra na mesa, ou volta para a partida que este aparelho deixou no meio.
function resume(old) {
  if (!old || !["table", "solo", "host", "guest"].includes(old.role)) return false;
  if (old.role !== "table" && (!valid(old.S) || (old.role === "guest" && old.J?.key !== old.S.key))) return false;
  if ((old.role === "host" || old.role === "guest") && !(Date.now() - old.em < IDLE)) return false; // partida abandonada
  reset(); role = old.role; S = old.S || null; J = old.J || null; met = true; if (S && old.em) lastAt = old.em; draw(); if (S) plan();
  return true;
}
$("top").querySelector(".acts").insertAdjacentHTML("beforebegin", `<p id="nota" role="status"></p>`);
$("create").addEventListener("click", () => {
  const old = load(dev, GAME); save(dev, "nome", nick());
  if (!(old && old.S && old.S.p !== "end" && resume(old))) start("table", null, null);
  open(); scrollTo(0, 0);
});
$("mode").addEventListener("change", () => { save(dev, "duracao", $("mode").value); save(dev, "duracaoEm", Date.now()); });
$("solo").addEventListener("click", solo);
$("fan").innerHTML = T.fan.map(c => cardHtml(CARDS.findIndex(x => x[0] === c))).join("");
CARDS.forEach((c, i) => { new Image().src = i === SUPER ? "../logo.svg" : T.img(c); }); // deixa tudo carregado antes da partida
$("nick").value = load(dev, "nome") || "";
if (load(dev, "duracao") === "full") $("mode").value = "full";
if (resume(load(tab, GAME)) && role !== "solo") open();
}
