function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

/* Typing Animation */
const text = ["AI Developer", "Data Analyst", "Web Developer"];
let i = 0, j = 0;
let currentText = "", isDeleting = false;

function type() {
  currentText = text[i];

  if (!isDeleting) {
    document.getElementById("typing").innerHTML = currentText.substring(0, j++);
  } else {
    document.getElementById("typing").innerHTML = currentText.substring(0, j--);
  }

  if (j == currentText.length) isDeleting = true;
  if (j == 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();