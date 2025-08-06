const openModal = document.querySelectorAll(".open-modal");
const modal = document.querySelector(".modal");
const close = document.querySelector(".close-modal");
const bgBlur = document.querySelector(".bg-blur");
const openModalf = function () {
  modal.classList.remove("hidden");
  bgBlur.classList.remove("hidden");
};
const closeModalf = function () {
  modal.classList.add("hidden");
  bgBlur.classList.add("hidden");
};
for (let i = 0; i < openModal.length; i++) {
  openModal[i].addEventListener("click", openModalf);
}
close.addEventListener("click", closeModalf);
bgBlur.addEventListener("click", closeModalf);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModalf();
  }
});
