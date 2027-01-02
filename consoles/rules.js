// Regras da partida, sem nada de tela. Jogador 0 = quem criou, jogador 1 = quem entrou.
const QUICK_ROUNDS = 15;
const OLDER = 0; // no ano de lançamento vence o menor número, ou seja, o jogo mais antigo
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// d: montes dos dois; pot: cartas acumuladas em empates; t: de quem é a vez; r: rodada;
// p: fase (wait, pick, show, end); a: atributo escolhido; w: vencedor da rodada ou do jogo (-1 = empate)
function deal(s) {
  const all = shuffle(CARDS.map((_, i) => i));
  // São 33 cartas: um sorteado recebe 17, e quem recebeu 16 começa escolhendo.
  const extra = Math.random() < .5 ? 0 : 1, cut = extra ? 16 : 17;
  return superFirst({ ...s, no: (s.no || 0) + 1, d: [all.slice(0, cut), all.slice(cut)], pot: [], t: 1 - extra, r: 1, p: "pick", a: null, w: null, tb: null });
}
function duel(c0, c1, a) {
  const x = CARDS[c0][3][a], y = CARDS[c1][3][a];
  return x === y ? -1 : (a === OLDER ? x < y : x > y) ? 0 : 1;
}
// Se a Supercarta está no topo de um dos montes, quem a tem vence a rodada sem escolher atributo.
function superFirst(s) {
  const own = s.d.findIndex(d => d[0] === SUPER);
  return own < 0 ? s : { ...s, p: "show", a: null, w: own };
}
function pick(s, who, a) {
  if (s.p !== "pick" || s.t !== who || !Number.isInteger(a) || a < 0 || a > 3) return s;
  return { ...s, p: "show", a, w: duel(s.d[0][0], s.d[1][0], a) };
}
function next(s) {
  if (s.p !== "show") return s;
  const d = s.d.map(x => x.slice(1)); let won = [s.d[0][0], s.d[1][0], ...s.pot];
  let pot = won, t = s.t;
  // Depois de vencer, a Supercarta vai para o fim do monte do adversário. Se ficasse com o dono, ele nunca perderia o jogo.
  if (won.includes(SUPER) && d[1 - s.w].length) { won = won.filter(c => c !== SUPER); d[1 - s.w].push(SUPER); }
  if (s.w >= 0) { d[s.w].push(...shuffle(won)); pot = []; t = s.w; }
  const n = { ...s, d, pot, t, r: s.r + 1, p: "pick", a: null, w: null, tb: s.w < 0 ? s.a : null };
  if (!d[0].length || !d[1].length || (s.mode === "quick" && s.r >= QUICK_ROUNDS && s.w >= 0))
    return { ...n, r: s.r, p: "end", w: Math.sign(d[0].length - d[1].length) === 0 ? -1 : d[0].length > d[1].length ? 0 : 1 };
  // Depois de um empate, a próxima carta disputa o mesmo atributo, sem nova escolha.
  const f = superFirst(n);
  return f.p === "pick" && f.tb !== null ? pick(f, f.t, f.tb) : f;
}
// O computador joga como uma pessoa: recebe só a própria carta, nunca a do adversário nem a ordem dos montes.
// Avalia se cada número da carta é alto ou baixo para este baralho, com uma margem de erro, e escolhe o que lhe parece mais forte.
const GUESS = .5; // tamanho da margem de erro: 0 seria um cálculo perfeito
function botPick(card) {
  const feel = [0, 1, 2, 3].map(a => CARDS.filter((c, i) => i !== SUPER && duel(card, i, a) === 0).length / SUPER + (Math.random() - .5) * GUESS);
  return feel.indexOf(Math.max(...feel));
}
