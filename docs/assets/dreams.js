// Ported from php-app/pages/dreams.php. Fixes the original bug where the inline
// script also carried a `src` attribute (a <script> with `src` ignores its inline body).

document.getElementById("dreamForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const dreamText = document.getElementById("dreamText").value.trim();
  if (!dreamText) return;
  previousEntries.unshift(dreamText);
  displayDreamEntries(previousEntries);
  document.getElementById("dreamForm").reset();
  updateStarRating(0);
  document.getElementById("charCount").textContent = "0/1000";
});

const stars = document.querySelectorAll(".star-rating label");
let currentRating = 0;
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    currentRating = index + 1;
    updateStarRating(currentRating);
  });
});
function updateStarRating(rating) {
  stars.forEach((star, index) => {
    star.style.color = index < rating ? "#ffc107" : "#ddd";
  });
}

const dreamTextEl = document.getElementById("dreamText");
const charCount = document.getElementById("charCount");
dreamTextEl.addEventListener("input", function () {
  charCount.textContent = `${this.value.length}/1000`;
});

const searchBar = document.getElementById("searchBar");
searchBar.addEventListener("input", function () {
  filterDreamEntries(this.value.toLowerCase());
});
function filterDreamEntries(searchText) {
  const filtered = previousEntries.filter((entry) => entry.toLowerCase().includes(searchText));
  displayDreamEntries(filtered);
}

function displayDreamEntries(entries) {
  entriesContainer.innerHTML = "<h2>Previous Entries</h2>";
  if (entries.length === 0) {
    entriesContainer.innerHTML += "<p>No entries yet.</p>";
    return;
  }
  entries.forEach((entry) => {
    const p = document.createElement("p");
    p.textContent = entry;
    entriesContainer.appendChild(p);
  });
}

// Mock data
const previousEntries = [
  "I was flying over the mountains, weightless and calm.",
  "I found a hidden door in my childhood house that led to a library.",
  "I was back in school, but somehow already knew everyone.",
];

const recommendedReadings = [
  { title: "Understanding Dreams", url: "https://example.com/dreams1" },
  { title: "The World of Dreams", url: "https://example.com/dreams2" },
];

const entriesContainer = document.getElementById("previousEntries");
displayDreamEntries(previousEntries);

const readingsContainer = document.getElementById("recommendedReadings");
recommendedReadings.forEach((reading) => {
  const a = document.createElement("a");
  a.href = reading.url;
  a.textContent = reading.title;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  readingsContainer.appendChild(a);
});
