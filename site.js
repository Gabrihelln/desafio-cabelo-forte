// Link do checkout: troque aqui e todos os botões de compra (com data-checkout) passam a usar o novo endereço.
const CHECKOUT_URL = "https://pay.wiapy.com/3Iw6p8OT4z"; // Checkout Wiapy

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

// Meta Pixel: avisa o Meta quando a pessoa clica em qualquer botão de compra.
document.querySelectorAll("a[data-checkout]").forEach(link => {
  link.addEventListener("click", () => {
    if (window.fbq) fbq("track", "InitiateCheckout", {value: 27.00, currency: "BRL", content_name: "Desafio Cabelo Forte em 14 Dias"});
  });
});
