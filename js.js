//
window.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;

  console.log("✅ DOM is fully loaded");

  function showNextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    console.log("➡️ slide moved to:", currentIndex);
  }

  setInterval(showNextSlide, 3000);
});

function goAbout() {
  window.location.href = "about.html";
}
// console.log("✅ Slider JavaScript file is loaded!");

// const slider = document.querySelector(".slider");
// const slides = document.querySelectorAll(".slide");
// let currentIndex = 0;

// function showNextSlide() {
//   currentIndex = (currentIndex + 1) % slides.length;
//   slider.style.transform = `translateX(-${currentIndex * 100}%)`;
// }

// setInterval(showNextSlide, 3000);

// const slider = document.querySelector(".slider");
// const slides = document.querySelectorAll(".slide");
// let currentIndex = 0;
// const totalSlides = slides.length;
// function showSlide(index) {
//   slider.style.transform = `translateX(-${index * 100}%)`;
// }

// function nextSlide() {
//   currentIndex = (currentIndex + 1) % totalSlides;
//   showSlide(currentIndex);
// }

// setInterval(nextSlide, 3000);
// function moveToNextSlide() {
//   currentIndex = (currentIndex + 1) % totalSlides;
//   updateSlider();
// }

// function updateSlider() {
//   slider.style.transform = `translateX(-${currentIndex * 100}%)`;
// }

// // Auto-slide every 3 seconds (3000ms)
// setInterval(moveToNextSlide, 3000);

///
