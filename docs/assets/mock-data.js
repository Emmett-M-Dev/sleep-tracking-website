// Sample sleep-tracker data for the static GitHub Pages demo.
// Stands in for the MySQL `sleep_tracker` table the full PHP app reads from.
// Oldest first. One gap (2026-07-13) is deliberate, to show the streak logic reset.
const SLEEP_ENTRIES = [
  { date: "2026-07-07", sleepTime: "23:10", wakeTime: "06:40", duration: "07:30:00", quality: "Good",      comments: "Read before bed" },
  { date: "2026-07-08", sleepTime: "23:45", wakeTime: "06:50", duration: "07:05:00", quality: "Fair",      comments: "Late night work" },
  { date: "2026-07-09", sleepTime: "22:50", wakeTime: "07:10", duration: "08:20:00", quality: "Excellent", comments: "Early to bed, felt great" },
  { date: "2026-07-10", sleepTime: "00:20", wakeTime: "07:30", duration: "07:10:00", quality: "Fair",      comments: "Watched a movie" },
  { date: "2026-07-11", sleepTime: "23:30", wakeTime: "06:45", duration: "07:15:00", quality: "Good",      comments: "Normal night" },
  { date: "2026-07-12", sleepTime: "01:10", wakeTime: "07:50", duration: "06:40:00", quality: "Bad",       comments: "Stressful day" },
  { date: "2026-07-14", sleepTime: "23:20", wakeTime: "07:00", duration: "07:40:00", quality: "Good",      comments: "Back on track" },
  { date: "2026-07-15", sleepTime: "22:55", wakeTime: "06:55", duration: "08:00:00", quality: "Excellent", comments: "Great sleep" },
  { date: "2026-07-16", sleepTime: "23:05", wakeTime: "06:50", duration: "07:45:00", quality: "Good",      comments: "Consistent bedtime" },
  { date: "2026-07-17", sleepTime: "23:15", wakeTime: "07:00", duration: "07:45:00", quality: "Good",      comments: "Relaxed evening" },
  { date: "2026-07-18", sleepTime: "22:40", wakeTime: "06:30", duration: "07:50:00", quality: "Excellent", comments: "Wind-down routine worked" },
  { date: "2026-07-19", sleepTime: "23:50", wakeTime: "06:45", duration: "06:55:00", quality: "Fair",      comments: "Slightly late" },
  { date: "2026-07-20", sleepTime: "23:00", wakeTime: "07:15", duration: "08:15:00", quality: "Excellent", comments: "Best sleep this week" },
];

// Working copy the demo mutates (e.g. tracker form submissions) without touching the original sample.
function getSleepEntries() {
  const stored = sessionStorage.getItem("sleepio_demo_entries");
  if (stored) {
    try { return JSON.parse(stored); } catch (e) { /* fall through to defaults */ }
  }
  return JSON.parse(JSON.stringify(SLEEP_ENTRIES));
}

function saveSleepEntries(entries) {
  sessionStorage.setItem("sleepio_demo_entries", JSON.stringify(entries));
}

function addSleepEntry(entry) {
  const entries = getSleepEntries();
  entries.push(entry);
  entries.sort((a, b) => a.date.localeCompare(b.date));
  saveSleepEntries(entries);
  return entries;
}
