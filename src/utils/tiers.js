// Tier definitions
// Each tier has an id, display info, and the streak range it covers
const TIERS = [
  { id: 'stormy',  label: 'Stormy',       icon: '⛈️',  desc: 'Today is a good day to start.',    minStreak: 0,  maxStreak: 0,     barMax: 1,  bodyClass: 'tier-stormy'  },
  { id: 'rainy',   label: 'Rainy',         icon: '🌧️',  desc: 'The rain comes before the sun.',    minStreak: 1,  maxStreak: 3,     barMax: 4,  bodyClass: 'tier-rainy'   },
  { id: 'neutral', label: 'Partly Cloudy', icon: '⛅',  desc: 'The skies are clearing.',            minStreak: 4,  maxStreak: 11,    barMax: 12, bodyClass: 'tier-neutral'  },
  { id: 'sunny',   label: 'Mostly Sunny',  icon: '🌤️',  desc: 'The sun is breaking through!',      minStreak: 12, maxStreak: 99999, barMax: 20, bodyClass: 'tier-sunny'   }
];

// Returns the correct tier object for a given streak number
function getTier(streak) {
  var result = TIERS[0];
  for (var i = 0; i < TIERS.length; i++) {
    if (streak >= TIERS[i].minStreak) {
      result = TIERS[i];
    }
  }
  return result;
}

// Returns the app-wide tier based on the best streak across all habits
function getAppTier(habits) {
  if (habits.length === 0) {
    return TIERS[0]; // default to stormy on first load
  }
  var best = 0;
  for (var i = 0; i < habits.length; i++) {
    if (habits[i].streak > best) {
      best = habits[i].streak;
    }
  }
  return getTier(best);
}

// Returns today's date as a readable string
function getToday() {
  return new Date().toDateString();
}

export { TIERS, getTier, getAppTier, getToday };
