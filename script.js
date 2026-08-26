# script.js

```javascript
// ================================
// MENU MOBILE
// ================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// ================================
// FECHAR MENU AO CLICAR EM UM LINK
// ================================

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});


// ================================
// ANO AUTOMÁTICO NO RODAPÉ
// ================================

const copyright = document.querySelector(".copyright p");

if (copyright) {
    const ano = new Date().getFullYear();

    copyright.textContent =
        `© ${ano} Mariscada. Projeto desenvolvido para fins acadêmicos.`;
}
```
