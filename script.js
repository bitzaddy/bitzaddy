// Paste your deployed Google Apps Script Web App URL here after setup.
const BITZADDY_FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbxhxuguu8xgMGmLmO6yMjxYqXW6Y-v_B54OTUmC8LmrNEZUt0GpZnVB2dHHKRuQtSGBGg/exec";

const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const current = document.getElementById("slide-current");
let activeSlide = 0;
let slideTimer;
function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === activeSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === activeSlide));
  current.textContent = String(activeSlide + 1).padStart(2, "0");
}
function restartSlideshow() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(activeSlide + 1), 4500);
}
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartSlideshow(); }));
restartSlideshow();
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile swipe support.
const slideshow = document.getElementById("slideshow");
let touchStartX = null;
slideshow.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].clientX; }, {passive:true});
slideshow.addEventListener("touchend", e => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) { showSlide(activeSlide + (dx < 0 ? 1 : -1)); restartSlideshow(); }
  touchStartX = null;
}, {passive:true});

const form = document.getElementById("application-form");
const statusEl = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (BITZADDY_FORM_ENDPOINT.includes("PASTE_GOOGLE_APPS_SCRIPT")) {
    statusEl.textContent = "The application form is designed. Email delivery will activate once the Google setup is connected.";
    return;
  }
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.consent = document.getElementById("consent").checked ? "yes" : "no";
  payload.submittedAt = new Date().toISOString();
  submitButton.disabled = true;
  submitButton.innerHTML = "Submitting…";
  statusEl.textContent = "";
  try {
    // Apps Script accepts a simple POST; no account credentials are collected.
    await fetch(BITZADDY_FORM_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},
      body: new URLSearchParams(payload).toString()
    });
    form.hidden = true;
    document.getElementById("success-panel").hidden = false;
  } catch (error) {
    statusEl.textContent = "We couldn't submit your application. Please try again or email contactbitzaddy@gmail.com.";
    submitButton.disabled = false;
    submitButton.innerHTML = 'Submit application <span>→</span>';
  }
});
