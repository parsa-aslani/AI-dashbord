const offcanvasScrolling = document.getElementById("offcanvasScrolling");
const bsOffcanvas = new bootstrap.Offcanvas(offcanvasScrolling);
const closeoffcanvas = document.getElementById("closeoffcanvas");
const offcanvas_btn = document.querySelector(".offcanvas-btn");
function offcanvasshow() {
  if (window.innerWidth > 768) {
    bsOffcanvas.show();
    closeoffcanvas.classList.add("disnone");
    offcanvas_btn.classList.add("disnone");
  } else {
    bsOffcanvas.hide();
    closeoffcanvas.classList.remove("disnone");
    offcanvas_btn.classList.remove("disnone");
  }
}
offcanvasshow();
window.addEventListener("resize", () => {
  offcanvasshow();
});
// change-mode
const change_mode_box = document.querySelector(".change-mode-box");
const change_mode_btn = document.querySelector(".change-mode-btn");
change_mode_box.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    change_mode_btn.innerHTML = '<i class="fas fa-sun my-auto"></i>';
    change_mode_btn.style.marginRight = "0px";
  } else {
    change_mode_btn.innerHTML = '<i class="fas fa-moon my-auto"></i>';
    change_mode_btn.style.marginRight = "32.5px";
  }
});
