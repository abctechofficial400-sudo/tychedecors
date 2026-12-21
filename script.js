// SHOP SETTINGS
// Add the shop's WhatsApp number with country code, digits only, e.g. "91XXXXXXXXXX".
// While this is empty, the WhatsApp buttons stay hidden.
const WHATSAPP_NUMBER = "";

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

if (WHATSAPP_NUMBER) {
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.hidden = false;
    a.target = "_blank";
    a.rel = "noopener";
    a.href = waLink("Hello Tyche, I have a question about your shop.");
  });
  document.getElementById("detail-visit").hidden = true;
}

// Gift finder
const showPicks = (value) =>
  document.querySelectorAll(".picks").forEach((p) => { p.hidden = p.dataset.occasion !== value; });
document.querySelectorAll('input[name="occasion"]').forEach((input) => {
  input.addEventListener("change", () => showPicks(input.value));
  if (input.checked) showPicks(input.value); // browsers may restore an earlier choice
});

// Product details
const dialog = document.getElementById("detail");
const set = (id, text) => { document.getElementById(id).textContent = text; };
document.querySelectorAll(".piece").forEach((piece) => {
  piece.addEventListener("click", () => {
    const photo = piece.querySelector("img");
    const name = piece.querySelector(".name").textContent;
    const big = document.getElementById("detail-img");
    big.src = photo.src;
    big.alt = photo.alt;
    set("detail-name", name);
    set("detail-spec", piece.querySelector(".spec").textContent);
    set("detail-desc", piece.dataset.desc);
    if (WHATSAPP_NUMBER) {
      document.getElementById("detail-ask").href = waLink(`Hello Tyche, is the "${name}" available?`);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
document.getElementById("detail-visit").addEventListener("click", (e) => {
  e.preventDefault();
  dialog.close();
  document.getElementById("visit").scrollIntoView();
});

// Wall art arrows
const rail = document.querySelector(".rail");
const arrows = document.querySelectorAll(".rail-nav button");
const updateArrows = () => {
  arrows[0].disabled = rail.scrollLeft < 8;
  arrows[1].disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
};
arrows.forEach((b) => b.addEventListener("click", () => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollBy({ left: b.dataset.dir * rail.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
}));
rail.addEventListener("scroll", updateArrows, { passive: true });
addEventListener("resize", updateArrows);
updateArrows();
