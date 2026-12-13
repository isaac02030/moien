/* Registra o service worker e mostra o botão "Instalar app" quando o navegador permite.
   No iPhone/iPad, que não têm esse botão, mostra uma dica de como adicionar à Tela de Início. */
(function(){
  "use strict";
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(erro => {
      console.warn("Service worker não registrado:", erro);
    });
  });

  const instalado = () =>
    window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);

  let pedido = null;
  let botao = null;

  function esconder(){
    if (botao){ botao.remove(); botao = null; }
  }

  function mostrar(){
    if (botao || !document.body || instalado()) return;
    botao = document.createElement("button");
    botao.type = "button";
    botao.className = "pwa-instalar";
    botao.textContent = "📲 Instalar app";
    botao.setAttribute("aria-label", "Instalar o Moien neste aparelho");
    botao.addEventListener("click", async () => {
      if (!pedido) return;
      pedido.prompt();
      try { await pedido.userChoice; } catch { /* usuário fechou o aviso */ }
      pedido = null;
      esconder();
    });
    document.body.appendChild(botao);
  }

  window.addEventListener("beforeinstallprompt", evento => {
    evento.preventDefault();
    pedido = evento;
    mostrar();
  });
  window.addEventListener("appinstalled", () => { pedido = null; esconder(); });

  /* Dica para iPhone e iPad (Safari não dispara beforeinstallprompt). */
  const CHAVE_DICA = "moien-dica-ios-fechada";
  const ehIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function dicaFechada(){
    try { return localStorage.getItem(CHAVE_DICA) === "1"; } catch { return false; }
  }

  function mostrarDicaIOS(){
    if (!ehIOS || instalado() || dicaFechada() || !document.body) return;
    const caixa = document.createElement("div");
    caixa.className = "pwa-dica";
    caixa.setAttribute("role", "status");
    const texto = document.createElement("p");
    texto.innerHTML = "Para instalar o Moien: toque em <b>Compartilhar</b> (o quadrado com a seta) e depois em <b>Adicionar à Tela de Início</b>.";
    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.textContent = "Entendi";
    fechar.addEventListener("click", () => {
      try { localStorage.setItem(CHAVE_DICA, "1"); } catch { /* armazenamento indisponível */ }
      caixa.remove();
    });
    caixa.append(texto, fechar);
    document.body.appendChild(caixa);
  }

  if (document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", mostrarDicaIOS);
  } else {
    mostrarDicaIOS();
  }
})();