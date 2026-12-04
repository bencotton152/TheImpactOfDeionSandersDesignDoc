/* Design document: header, reading progress and click-to-enlarge images */
(function () {
  "use strict";
  const header = document.getElementById("header");
  const bar = document.getElementById("progress");
  new IntersectionObserver(
    (entries) => entries.forEach((e) => header.classList.toggle("solid", !e.isIntersecting)),
    { rootMargin: "-56px 0px 0px 0px" }
  ).observe(document.getElementById("cover"));

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Enlarged image");
  box.innerHTML = "<img alt=\"\">";
  document.body.appendChild(box);
  const big = box.querySelector("img");
  document.querySelectorAll(".gallery img, .shot img").forEach((img) => {
    img.addEventListener("click", () => { big.src = img.src; big.alt = img.alt; box.classList.add("open"); });
  });
  box.addEventListener("click", () => box.classList.remove("open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") box.classList.remove("open"); });
})();
