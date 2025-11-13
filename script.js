document.addEventListener("DOMContentLoaded", () => {
  const goTo = (url) => window.location.href = url;

  const iniciar = document.getElementById("btnIniciar");
  if (iniciar) iniciar.addEventListener("click", () => goTo("login.html"));

  const loginBtn = document.getElementById("btnLogin");
  if (loginBtn) loginBtn.addEventListener("click", () => goTo("home.html"));

  const mercadoBtn = document.getElementById("btnMercado");
  if (mercadoBtn) mercadoBtn.addEventListener("click", () => goTo("mercado.html"));

  const productoBtns = document.querySelectorAll(".verProducto");
  productoBtns.forEach(btn => btn.addEventListener("click", () => goTo("producto.html")));

  const pagarBtn = document.getElementById("btnPagar");
  if (pagarBtn) pagarBtn.addEventListener("click", () => {
    alert("Pago realizado con éxito ✅");
    goTo("home.html");
  });
});
