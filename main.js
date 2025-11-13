const bars = document.querySelector('.menu-bars');
const menu1 = document.querySelector('.sidebar');
const leave = document.querySelector('#left');

menu1.style.display = 'none';

bars.addEventListener('click', () => {
  menu1.style.display = 'flex'
});
leave.addEventListener('click', () => {
  menu1.style.display = 'none'
});

const filterButtons = document.querySelectorAll(".filters button");
const courses = document.querySelectorAll(".course-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters button.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.getAttribute("data-filter");
    courses.forEach(course => {
      if (filter === "all" || course.dataset.category === filter) {
        course.style.display = "block";
      } else {
        course.style.display = "none";
      }
    });
  });
});
