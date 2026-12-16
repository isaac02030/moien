/* Service worker do Moien: deixa o app funcionar offline e guarda os áudios já tocados. */
const VERSAO = "moien-v5";
const CACHE_AUDIO = "moien-audio-v1";
const NUCLEO = [
  "./",
  "./index.html",
  "./pwa.js",
  "./manifest.webmanifest",
  "./audio/manifest.js",
  "./audio/exemplos.js",
  "./audio/tts.js",
  "./conteudo/a1.js",
  "./conteudo/a1-mais.js",
  "./conteudo/a2.js",
  "./conteudo/a2-mais.js",
  "./conteudo/b1.js",
  "./conteudo/b1-mais.js",
  "./conteudo/b2.js",
  "./conteudo/b2-mais.js",
  "./conteudo/c1.js",
  "./conteudo/c1-mais.js",
  "./icones/icone-192.png",
  "./icones/icone-512.png",
  "./icones/icone-maskable-512.png",
  "./icones/apple-touch-icon.png",
  "./icones/favicon-64.png"
];
const EXT_AUDIO = /\.(wav|m4a|mp3|ogg|opus)$/i;

self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(VERSAO).then(cache => cache.addAll(NUCLEO)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(
        chaves.filter(c => c !== VERSAO && c !== CACHE_AUDIO).map(c => caches.delete(c))
      ))
      .then(() => self.clients.claim())
  );
});

/* Áudio: primeiro o cache, depois a rede. Pedidos com Range recebem 206,
   porque o Safari do iPhone exige isso para tocar mídia vinda do service worker. */
async function respostaAudio(pedido){
  const cache = await caches.open(CACHE_AUDIO);
  let resposta = await cache.match(pedido.url);
  if (!resposta){
    resposta = await fetch(pedido.url);
    if (resposta.status !== 200) return resposta;
    await cache.put(pedido.url, resposta.clone());
  }
  const range = pedido.headers.get("range");
  if (!range) return resposta;

  const dados = await resposta.arrayBuffer();
  const total = dados.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let inicio = m && m[1] ? Number(m[1]) : 0;
  let fim = m && m[2] ? Number(m[2]) : total - 1;
  if (m && !m[1] && m[2]){ inicio = Math.max(0, total - Number(m[2])); fim = total - 1; }
  if (inicio >= total){
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
  }
  fim = Math.min(fim, total - 1);
  return new Response(dados.slice(inicio, fim + 1), {
    status: 206,
    headers: {
      "Content-Type": resposta.headers.get("Content-Type") || "audio/wav",
      "Content-Range": `bytes ${inicio}-${fim}/${total}`,
      "Content-Length": String(fim - inicio + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

/* Resto do app: primeiro a rede (para receber atualizações), depois o cache. */
/* Resto do app: rede primeiro, mas se a rede demorar mais de 3 s (Wi-Fi ruim, metrô)
   usa a cópia guardada; a rede continua em segundo plano e atualiza o cache. */
async function respostaApp(evento){
  const pedido = evento.request;
  const cache = await caches.open(VERSAO);
  const daRede = fetch(pedido).then(async resposta => {
    if (resposta.status === 200) await cache.put(pedido, resposta.clone());
    return resposta;
  });
  evento.waitUntil(daRede.catch(() => {}));
  const guardada = (await cache.match(pedido, { ignoreSearch: true })) ||
    (pedido.mode === "navigate" ? await cache.match("./index.html") : undefined);
  if (!guardada) return daRede;
  const espera = new Promise(ok => setTimeout(() => ok(guardada), 3000));
  return Promise.race([daRede.catch(() => guardada), espera]);
}

self.addEventListener("fetch", evento => {
  const pedido = evento.request;
  if (pedido.method !== "GET") return;
  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return;
  evento.respondWith(EXT_AUDIO.test(url.pathname) ? respostaAudio(pedido) : respostaApp(evento));
});