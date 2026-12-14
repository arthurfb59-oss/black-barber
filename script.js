// Troque pelo número real: 55 + DDD + número, só dígitos
const WHATSAPP = "5500000000000";

document.documentElement.classList.add("js");

// Monta os links do WhatsApp com a mensagem pronta
document.querySelectorAll("[data-zap]").forEach((link) => {
  const servico = link.dataset.zap;
  const mensagem = servico
    ? `Olá! Quero agendar: ${servico}.`
    : "Olá! Quero agendar um horário na BLACK BARBER.";
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Menu do celular
const botao = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botao.setAttribute("aria-expanded", abrir);
}
botao.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") alternarMenu(false);
});

// Destaca o horário de hoje e atualiza o ano
const hoje = new Date();
document.querySelectorAll("[data-dias]").forEach((linha) => {
  if (linha.dataset.dias.split(",").includes(String(hoje.getDay()))) {
    linha.classList.add("hoje");
  }
});
document.getElementById("ano").textContent = hoje.getFullYear();
