// Link do checkout: troque aqui e todos os botões de compra (com data-checkout) passam a usar o novo endereço.
const CHECKOUT_URL = ""; // PENDENTE: colar a URL HTTPS do checkout

// Repassa ao checkout os parâmetros que vieram do anúncio (UTMs, fbclid etc.) para não perder o rastreamento.
if (CHECKOUT_URL.startsWith("https://")) {
  const url = new URL(CHECKOUT_URL);
  new URLSearchParams(location.search).forEach((valor, chave) => {
    if (!url.searchParams.has(chave)) url.searchParams.append(chave, valor);
  });
  document.querySelectorAll("a[data-checkout]").forEach(link => { link.href = url.href; });
}

// Barra fixa de compra no celular: aparece depois da primeira tela e some na seção da oferta.
const barra = document.querySelector(".sticky");
function atualizar() {
  const r = document.querySelector("#oferta").getBoundingClientRect();
  barra.hidden = scrollY < innerHeight || (r.top < innerHeight && r.bottom > 0);
}
addEventListener("scroll", atualizar, {passive: true});
addEventListener("resize", atualizar);
atualizar();

// Carrossel de prints de depoimentos.
const carrossel = document.querySelector(".carousel");
if (carrossel) {
  const trilho = carrossel.querySelector(".track");
  const slides = [...trilho.children];
  const anterior = carrossel.querySelector(".prev");
  const proximo = carrossel.querySelector(".next");
  const pontos = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Ver depoimento " + (i + 1));
    b.addEventListener("click", () => irPara(i));
    return b;
  });
  carrossel.querySelector(".dots").append(...pontos);
  const atual = () => {
    const base = trilho.getBoundingClientRect().left;
    let melhor = 0, menor = Infinity;
    slides.forEach((s, i) => { const d = Math.abs(s.getBoundingClientRect().left - base); if (d < menor) { menor = d; melhor = i; } });
    return melhor;
  };
  const fim = () => trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4;
  function irPara(i) {
    const alvo = slides[Math.max(0, Math.min(i, slides.length - 1))];
    trilho.scrollTo({left: alvo.offsetLeft - slides[0].offsetLeft});
  }
  function marcar() {
    const i = fim() ? slides.length - 1 : atual();
    pontos.forEach((p, j) => p.setAttribute("aria-current", j === i ? "true" : "false"));
    anterior.disabled = trilho.scrollLeft <= 4;
    proximo.disabled = fim();
  }
  anterior.addEventListener("click", () => irPara(atual() - 1));
  proximo.addEventListener("click", () => irPara(atual() + 1));
  trilho.addEventListener("scroll", marcar, {passive: true});
  addEventListener("resize", marcar);
  marcar();
}
