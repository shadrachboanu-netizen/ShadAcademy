scipt.js
document.addEventListener("DOMContentLoaded", () => {
  const categoryCards = document.querySelectorAll(".category-card");
  const courseCards = document.querySelectorAll(".course-card");

  // Filter courses by category when a category card is clicked
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.querySelector("h3").textContent;

      courseCards.forEach((course) => {
        // Show all courses if "All" is clicked
        if (category === "All") {
          course.style.display = "block";
        } else {
          // Match category text with course title or instructor
          if (course.textContent.includes(category)) {
            course.style.display = "block";
          } else {
            course.style.display = "none";
          }
        }
      });
    });
  });

  // Add simple "browse next" functionality
  let currentIndex = 0;
  const nextButton = document.createElement("button");
  nextButton.textContent = "Next Course";
  document.querySelector("#courses").appendChild(nextButton);

  nextButton.addEventListener("click", () => {
    courseCards.forEach((course, index) => {
      course.style.display = index === currentIndex ? "block" : "none";
    });
    currentIndex = (currentIndex + 1) % courseCards.length;
  });
});
