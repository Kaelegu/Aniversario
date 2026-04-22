let pages = document.querySelectorAll(".page");
let current = 0;

function nextPage() {
  if (current < pages.length) {
    pages[current].style.zIndex = 100 - current;
    pages[current].classList.add("flipped");

    // Sombra que crece y desaparece simulando el doblez
    pages[current].style.filter = "drop-shadow(-8px 0px 12px rgba(0,0,0,0.5))";
    setTimeout(() => {
      pages[current - 1] && (pages[current].style.filter = "none");
    }, 1200);

    current++;
  }
}

function prevPage() {
  if (current > 0) {
    current--;
    pages[current].classList.remove("flipped");
  }
}

/* Click en el libro */
document.querySelector(".book").addEventListener("click", (e) => {
  let bookWidth = document.querySelector(".book").offsetWidth;

  if (e.offsetX > bookWidth / 2) {
    nextPage();
  } else {
    prevPage();
  }
});