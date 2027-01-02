// Conexão entre os dois navegadores, sem servidor próprio e sem conta.
// Cada aba publica o próprio estado inteiro em retransmissores MQTT públicos. Tudo vai cifrado (AES-GCM)
// com uma chave tirada do nome da mesa. Como este código é público, a cifra só afasta curiosos dos retransmissores.
const BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://test.mosquitto.org:8081/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
const BEAT = 3000, GONE = 11000;

async function channel(code) {
  const enc = new TextEncoder(), sha = async s => new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)));
  const topic = "supercarta/" + [...await sha("topico:" + code)].slice(0, 16).map(b => b.toString(16).padStart(2, "0")).join("");
  const key = await crypto.subtle.importKey("raw", await sha("chave:" + code), "AES-GCM", false, ["encrypt", "decrypt"]);
  return { topic,
    async seal(o) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const box = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(JSON.stringify(o))));
      const msg = new Uint8Array(12 + box.length); msg.set(iv); msg.set(box, 12); return msg;
    },
    async unseal(raw) { try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(0, 12) }, key, raw.slice(12)))); } catch { return null; } },
  };
}
const dial = url => mqtt.connect(url, { reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 30, clean: true });

async function connect(code, onPeers, onLink) {
  const { topic, seal, unseal } = await channel(code);
  const id = Math.random().toString(36).slice(2), others = new Map();
  let mine = {}, seq = 0, closed = false;

  const send = async () => {
    seq = Math.max(seq + 1, Date.now());
    const msg = await seal({ id, n: seq, p: typeof mine === "function" ? mine() : mine });
    for (const c of clients) if (c.connected) c.publish(topic, msg);
  };
  const tell = () => { if (!closed) onPeers([...others.values()].map(o => o.p)); };
  const hear = async raw => {
    const m = await unseal(raw);
    if (closed || !m || m.id === id || typeof m.n !== "number") return;
    const o = others.get(m.id);
    if (o && m.n <= o.n) return; // repetida ou atrasada: os retransmissores entregam a mesma mensagem
    others.set(m.id, { n: m.n, p: m.p && typeof m.p === "object" ? m.p : {}, at: Date.now() });
    if (!o) send();
    tell();
  };
  const link = () => { if (!closed) onLink(clients.some(c => c.connected)); };
  const clients = BROKERS.map(url => {
    const c = dial(url);
    c.on("connect", () => { c.subscribe(topic, () => send()); link(); });
    c.on("message", (t, raw) => hear(new Uint8Array(raw)));
    c.on("close", link); c.on("error", () => {});
    return c;
  });
  const beat = setInterval(() => {
    for (const [k, o] of others) if (Date.now() - o.at > GONE) others.delete(k);
    send(); tell();
  }, BEAT);
  // Ao voltar do WhatsApp o navegador pode ter derrubado a conexão: refaz na hora.
  const wake = () => { if (document.visibilityState === "visible") { for (const c of clients) if (!c.connected) c.reconnect(); send(); } };
  document.addEventListener("visibilitychange", wake); addEventListener("online", wake);
  return {
    presence(p) { mine = p; send(); },
    // bye: chave da partida que a pessoa deixou por vontade própria, para a outra não ficar esperando
    async close(bye) { mine = bye ? { bye } : {}; await send(); closed = true; clearInterval(beat); document.removeEventListener("visibilitychange", wake); removeEventListener("online", wake); for (const c of clients) c.end(); },
  };
}

// O menu só observa as mesas. onChange recebe, por mesa, os aparelhos da partida em andamento, ou nada se ela está livre.
async function watch(codes, onChange) {
  const list = await Promise.all(codes.map(async code => ({ code, seen: new Map(), ...await channel(code) })));
  const id = Math.random().toString(36).slice(2);
  const tell = () => onChange(Object.fromEntries(list.map(m => {
    for (const [k, o] of m.seen) if (Date.now() - o.at > GONE) m.seen.delete(k);
    return [m.code, [...m.seen.values()].find(o => o.pair)?.pair];
  })));
  for (const url of BROKERS) {
    const c = dial(url);
    // Quem está na mesa responde na hora a um aparelho novo, então o menu não espera a próxima batida.
    c.on("connect", () => { for (const m of list) c.subscribe(m.topic, async () => c.publish(m.topic, await m.seal({ id, n: Date.now(), p: {} }))); });
    c.on("message", async (topic, raw) => {
      const m = list.find(x => x.topic === topic), o = m && await m.unseal(new Uint8Array(raw));
      if (!o || o.id === id || typeof o.n !== "number" || m.seen.get(o.id)?.n >= o.n) return;
      const t = o.p?.t;
      m.seen.set(o.id, { n: o.n, at: Date.now(), pair: t?.lock && Array.isArray(t.pair) ? t.pair : null });
      tell();
    });
    c.on("error", () => {});
  }
  setInterval(tell, BEAT);
}
