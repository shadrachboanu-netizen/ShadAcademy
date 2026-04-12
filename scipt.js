// script.js

// Handle search bar input
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-bar input");

  searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      alert(`Searching for: ${searchInput.value}`);
      // Later: implement actual search logic
    }
  });

  // Handle login button
  const loginBtn = document.querySelector(".login-btn");
  loginBtn.addEventListener("click", () => {
    alert("Login functionality coming soon!");
    // You can redirect to login page here
    // window.location.href = "login.html";
  });

  // Handle signup form submission
  const signupForm = document.querySelector("#signup form");
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault(); // prevent page reload
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    alert(`Welcome ${name}! Your account with ${email} has been created.`);
    // Later: send data to backend (signup.php)
    signupForm.reset();
  });

  // Handle enroll buttons
  const enrollButtons = document.querySelectorAll(".enroll-btn");
  enrollButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Enrollment feature coming soon!");
      // You can redirect to course details page here
    });
  });
});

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
