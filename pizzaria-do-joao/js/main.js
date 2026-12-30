const moeda = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

document.getElementById("cardapio").innerHTML = CARDAPIO.map(c => `
  <section class="categoria ${c.escura ? "escura" : ""}" id="${c.id}">
    <h2>${c.titulo}</h2>
    <div class="lista">${c.itens.map(([nome, desc, preco, foto]) => `
      <article class="item">
        <img src="img/${foto}.svg" alt="Ilustração: ${nome}" loading="lazy">
        <div>
          <h3>${nome}</h3>
          <p>${desc}</p>
          <div class="linha">
            <span class="preco">${moeda(preco)}</span>
            <a class="btn js-pedido" href="#" data-item="${nome}" aria-label="Pedir ${nome}">Pedir</a>
          </div>
        </div>
      </article>`).join("")}
    </div>
  </section>`).join("");

document.addEventListener("click", e => {
  const botao = e.target.closest(".js-pedido");
  if (!botao) return;
  e.preventDefault();
  const texto = botao.dataset.item
    ? `Olá! Quero pedir: ${botao.dataset.item}.`
    : "Olá! Quero fazer um pedido.";
  if (/^550+$/.test(WHATSAPP)) {
    document.getElementById("previa").textContent = texto;
    document.getElementById("aviso").showModal();
  } else {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  }
});

const menu = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
const alternar = aberto => {
  nav.classList.toggle("aberto", aberto);
  menu.setAttribute("aria-expanded", aberto);
};
menu.addEventListener("click", () => alternar(!nav.classList.contains("aberto")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") alternar(false); });
