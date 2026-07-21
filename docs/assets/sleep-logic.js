// JS port of the scoring/streak/consistency logic from php-app/pages/sleep_data_display.php
// and php-app/pages/chartSleepData.php, operating on the in-browser mock dataset instead of MySQL.

function parseDurationToMinutes(duration) {
  const [h, m, s] = duration.split(":").map(Number);
  return h * 60 + m + (s || 0) / 60;
}

function timeToDecimalHours(time) {
  const [h, m] = time.split(":").map(Number);
  return h + m / 60;
}

function calculateSleepScore(entries) {
  if (entries.length === 0) return 0;
  const latest = entries[entries.length - 1];

  const qualityScoreMap = {
    Excellent: [90, 100],
    Good: [80, 89],
    Fair: [60, 79],
    Bad: [40, 59],
    "Very Bad": [0, 39],
  };
  const durationMultipliers = {
    optimal: 1.1,
    normal: 1.0,
    below_optimal: 0.9,
    low: 0.8,
    very_low: 0.7,
    extremely_low: 0.6,
  };

  const hoursSlept = parseDurationToMinutes(latest.duration) / 60;
  const baseRange = qualityScoreMap[latest.quality] || qualityScoreMap.Fair;
  const baseScore = (baseRange[0] + baseRange[1]) / 2;

  let durationKey = "normal";
  if (hoursSlept >= 7 && hoursSlept <= 9) durationKey = "optimal";
  else if (hoursSlept < 7 && hoursSlept >= 6) durationKey = "below_optimal";
  else if (hoursSlept < 6 && hoursSlept >= 5) durationKey = "low";
  else if (hoursSlept < 5 && hoursSlept >= 4) durationKey = "very_low";
  else if (hoursSlept < 4) durationKey = "extremely_low";

  let score = baseScore * durationMultipliers[durationKey];
  score = Math.max(baseRange[0], Math.min(score, baseRange[1]));

  if ((latest.quality === "Excellent" || latest.quality === "Good") && durationKey === "optimal") {
    score = Math.min(score + 1, baseRange[1]);
  }

  return Math.ceil(score);
}

function getLastSleepDuration(entries) {
  if (entries.length === 0) return "--:--";
  return entries[entries.length - 1].duration.slice(0, 5);
}

function getLatestWakeTime(entries) {
  if (entries.length === 0) return "--:--";
  return entries[entries.length - 1].wakeTime;
}

function calculateSleepStreak(entries) {
  if (entries.length === 0) return 0;
  const dates = entries.map((e) => e.date).sort().reverse();

  let streak = 0;
  let previous = new Date(dates[0]);
  for (let i = 0; i < dates.length; i++) {
    const current = new Date(dates[i]);
    const dayDiff = Math.round((previous - current) / 86400000);
    if (i !== 0 && dayDiff === 1) streak++;
    else if (i !== 0 && dayDiff > 1) break;
    previous = current;
  }
  return streak > 0 ? streak + 1 : 1;
}

function getSleepQualityAverage(entries) {
  if (entries.length === 0) return "No sleep data available";
  const scoreMap = { Excellent: 4, Good: 3, Fair: 2, Bad: 1, "Very Bad": 0 };
  const total = entries.reduce((sum, e) => sum + (scoreMap[e.quality] ?? 0), 0);
  const avg = total / entries.length;

  if (avg >= 3.5) return "Excellent";
  if (avg >= 2.5) return "Good";
  if (avg >= 1.5) return "Fair";
  return "Poor";
}

function getSleepTimeAverage(entries) {
  if (entries.length === 0) return "No sleep data available";
  const totalMinutes = entries.reduce((sum, e) => sum + parseDurationToMinutes(e.duration), 0);
  const avgMinutes = totalMinutes / entries.length;
  const hours = Math.floor(avgMinutes / 60);
  const minutes = Math.floor(avgMinutes % 60);
  return `${String(hours).padStart(2, "0")}hrs ${String(minutes).padStart(2, "0")}mins`;
}

function getAverageBedtime(entries) {
  if (entries.length === 0) return "No sleep data available";
  const adjusted = entries.map((e) => {
    let t = timeToDecimalHours(e.sleepTime);
    if (t < 13) t += 24;
    return t;
  });
  let mean = adjusted.reduce((a, b) => a + b, 0) / adjusted.length;
  if (mean > 24) mean -= 24;
  const hours = Math.floor(mean);
  const minutes = Math.round((mean - hours) * 60);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function calculateConsistencyScore(entries) {
  if (entries.length === 0) return 0;
  const adjusted = entries.map((e) => {
    let t = timeToDecimalHours(e.sleepTime);
    if (t < 13) t += 24;
    return t;
  });
  const mean = adjusted.reduce((a, b) => a + b, 0) / adjusted.length;
  const sumSquares = adjusted.reduce((sum, t) => sum + Math.pow(t - mean, 2), 0);
  const stdDev = Math.sqrt(sumSquares / adjusted.length);
  const maxStdDevForZeroScore = 2.5;
  return Math.max(0, 100 - (stdDev / maxStdDevForZeroScore) * 100).toFixed(2);
}

function calculateSleepStages(sleepTime, wakeTime, sleepQuality) {
  const [sh, sm] = sleepTime.split(":").map(Number);
  let [wh, wm] = wakeTime.split(":").map(Number);
  let durationMinutes = wh * 60 + wm - (sh * 60 + sm);
  if (durationMinutes < 0) durationMinutes += 24 * 60;

  const qualityAdjustments = {
    "very bad": { N1: 0.3, N2: 0.4, N3: 0.15, REM: 0.15 },
    bad: { N1: 0.25, N2: 0.45, N3: 0.2, REM: 0.1 },
    fair: { N1: 0.15, N2: 0.5, N3: 0.25, REM: 0.1 },
    good: { N1: 0.1, N2: 0.4, N3: 0.3, REM: 0.2 },
    excellent: { N1: 0.05, N2: 0.35, N3: 0.35, REM: 0.25 },
  };

  const cycles = Math.floor(durationMinutes / 90);
  const adjustments = qualityAdjustments[sleepQuality.toLowerCase()] || qualityAdjustments.fair;

  const sleepCycles = [];
  let remaining = durationMinutes;
  for (let c = 1; c <= cycles; c++) {
    const cycleDuration = Math.min(remaining, 90);
    remaining -= cycleDuration;
    sleepCycles.push({
      N1: Math.round(cycleDuration * adjustments.N1),
      N2: Math.round(cycleDuration * adjustments.N2),
      N3: Math.round(cycleDuration * adjustments.N3),
      REM: Math.round(cycleDuration * adjustments.REM),
    });
    if (remaining <= 0) break;
  }
  return sleepCycles;
}

function calculateStagePercentages(sleepCycles) {
  const totals = { N1: 0, N2: 0, N3: 0, REM: 0 };
  sleepCycles.forEach((cycle) => {
    Object.keys(totals).forEach((stage) => (totals[stage] += cycle[stage]));
  });
  const totalTime = Object.values(totals).reduce((a, b) => a + b, 0);
  const percentages = {};
  Object.keys(totals).forEach((stage) => {
    percentages[stage] = totalTime ? Math.round((totals[stage] / totalTime) * 100) : 0;
  });
  return percentages;
}
