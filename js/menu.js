
const buttons = document.querySelectorAll(".menu-button");

// Herstel de opgeslagen menustatus
buttons.forEach((button, index) => {
  const submenu = button.nextElementSibling;
  const menuId = `menu-${index}`;
  const isOpen = localStorage.getItem(menuId) === "open";

  if (isOpen) {
    submenu.classList.add("active");
    button.textContent = button.textContent.replace("+", "–");
  }

  button.addEventListener("click", () => {
    submenu.classList.toggle("active");

    const open = submenu.classList.contains("active");

    localStorage.setItem(menuId, open ? "open" : "closed");

    if (open) {
      button.textContent = button.textContent.replace("+", "–");
    } else {
      button.textContent = button.textContent.replace("–", "+");
    }
  });
});
