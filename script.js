document.getElementById("year").textContent = new Date().getFullYear();

const printButton = document.getElementById("print");
if (printButton) {
  printButton.addEventListener("click", () => window.print());
}
