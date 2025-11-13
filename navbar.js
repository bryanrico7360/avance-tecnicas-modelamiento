document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.createElement("nav");
  navbar.classList.add("bottom-nav");
  navbar.innerHTML = `
    <button class="nav-btn" onclick="window.location.href='home.html'">
      <img src="assets/icons/home.png" alt="Home" />
    </button>
    <button class="nav-btn" onclick="window.location.href='perfil.html'">
      <img src="assets/icons/perfil.png" alt="Perfil" />
    </button>
    <button class="nav-btn" onclick="logout()">
      <img src="assets/icons/logout.png" alt="Logout" />
    </button>
  `;
  document.body.appendChild(navbar);
});

function logout() {
  localStorage.removeItem("userRole");
  window.location.href = "index.html";
}
