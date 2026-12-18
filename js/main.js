document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });
  }

  const form = document.getElementById("orderForm");
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const select = document.getElementById("product");
    if (product && select) {
      const option = Array.from(select.options).find(item => item.textContent.trim() === product);
      if (option) select.value = option.value;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById("name").value.trim();
      document.getElementById("formMessage").textContent =
        "Дякуємо, " + name + "! Демонстраційну заявку сформовано. Дані не надсилалися.";
      form.reset();
    });
  }
});
