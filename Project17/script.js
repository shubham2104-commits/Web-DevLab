let projects = [
  { id: 1, title: "Portfolio Site", tech: "HTML", year: 2026, stars: 12 },
  { id: 2, title: "Pomodoro App", tech: "JS", year: 2026, stars: 30 },
  { id: 3, title: "Todo List", tech: "JS", year: 2025, stars: 5 },
  { id: 4, title: "Weather App", tech: "JS", year: 2025, stars: 18 },
  { id: 5, title: "Calculator", tech: "Java", year: 2025, stars: 8 }
];

for (let i = 0; i < projects.length; i++) {
  console.log(projects[i].title + " - " + projects[i].stars + " stars");
}

let titles = projects.map(function (p) {
  return p.title;
});
console.log("Titles:", titles);

let jsProjects = projects.filter(function (p) {
  return p.tech === "JS";
});
console.log("JS projects:", jsProjects);

let totalStars = projects.reduce(function (total, p) {
  return total + p.stars;
}, 0);
console.log("Total stars:", totalStars);

let newProject = { id: 6, title: "Quiz App", tech: "JS", year: 2026, stars: 3 };
let newList = [...projects, newProject];

console.log("Original length:", projects.length);
console.log("New list length:", newList.length);