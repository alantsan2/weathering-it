import { useState, useEffect } from 'react';
import HabitCard from './components/HabitCard';
import Toast from './components/Toast';
import { TIERS, getTier, getAppTier, getToday } from './utils/tiers';
import { buildWeatherLayer } from './utils/weatherLayer';

// Main App
function App() {

  // Load saved habits from localStorage
  const [habits, setHabits] = useState(function() {
    var saved = localStorage.getItem('weathering-it-habits');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  const [input, setInput] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Save habits to localStorage whenever they change
  useEffect(function() {
    localStorage.setItem('weathering-it-habits', JSON.stringify(habits));
  }, [habits]);

  // Update background and weather particles when the tier changes
  var appTier = getAppTier(habits);
  useEffect(function() {
    document.body.className = appTier.bodyClass;
    buildWeatherLayer(appTier.id);
  }, [appTier.id]);

  // Reset streaks for habits where a day was missed
  useEffect(function() {
    setHabits(function(prev) {
      return prev.map(function(h) {
        if (!h.lastCompleted) {
          return h;
        }
        var last = new Date(h.lastCompleted);
        var now = new Date();
        var diffDays = Math.floor((now - last) / 86400000);
        if (diffDays > 1) {
          return { id: h.id, name: h.name, streak: 0, lastCompleted: h.lastCompleted };
        }
        return h;
      });
    });
  }, []);

  // Show a toast notification
  function showToast(msg) {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(function() {
      setToastVisible(false);
    }, 2500);
  }

  // Add a new habit to the list
  function handleAdd() {
    var name = input.trim();
    if (name === '') {
      return;
    }
    var newHabit = {
      id: Date.now(),
      name: name,
      streak: 0,
      lastCompleted: null
    };
    setHabits(function(prev) {
      return [...prev, newHabit];
    });
    setInput('');
    showToast('"' + name + '" added! ⛈️');
  }

  // Mark a habit as complete for today and increment its streak
  function handleComplete(id) {
    setHabits(function(prev) {
      return prev.map(function(h) {
        if (h.id !== id) {
          return h;
        }
        var newStreak = h.streak + 1;
        var newTier = getTier(newStreak);
        var oldTier = getTier(h.streak);
        if (newTier.id !== oldTier.id) {
          setTimeout(function() {
            showToast(newTier.icon + ' ' + newTier.label + ' unlocked!');
          }, 300);
        } else {
          showToast('🌟 ' + h.name + ' — ' + newStreak + ' day streak!');
        }
        return {
          id: h.id,
          name: h.name,
          streak: newStreak,
          lastCompleted: getToday()
        };
      });
    });
  }

  // Remove a habit from the list
  function handleDelete(id) {
    setHabits(function(prev) {
      return prev.filter(function(h) {
        return h.id !== id;
      });
    });
    showToast('Habit removed.');
  }

  // Allow pressing Enter to add a habit
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleAdd();
    }
  }

  function handleInputChange(e) {
    setInput(e.target.value);
  }

  return (
    <div className="app-wrapper">

      <header className="app-header">
        <h1 className="app-title">Weathering It</h1>
        <p className="app-subtitle">Your habits shape your sky</p>
      </header>

      <div className="tier-banner">
        <span className="tier-icon">{appTier.icon}</span>
        <div>
          <div className="tier-label">{appTier.label}</div>
          <div className="tier-desc">{appTier.desc}</div>
        </div>
      </div>

      <div className="add-form">
        <input
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Add a new habit..."
        />
        <button className="btn-add" onClick={handleAdd}>+ Add</button>
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⛈️</div>
          <div>Add your first habit to start shaping the Weather.</div>
        </div>
      ) : (
        <div className="habit-grid">
          {habits.map(function(h) {
            return (
              <HabitCard
                key={h.id}
                habit={h}
                onComplete={handleComplete}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}

      <div className="legend">
        <div className="legend-title">Weather Tiers</div>
        <div className="legend-items">
          {TIERS.map(function(t) {
            var isActive = appTier.id === t.id;
            var rangeText = t.maxStreak === 99999 ? t.minStreak + '+d' : t.minStreak + '-' + t.maxStreak + 'd';
            return (
              <div key={t.id} className={isActive ? 'legend-item active' : 'legend-item'}>
                <span>{t.icon}</span>
                <span>{t.label}</span>
                <span className="li-range">{rangeText}</span>
              </div>
            );
          })}
        </div>
      </div>

      <Toast message={toastMessage} show={toastVisible} />

    </div>
  );
}

export default App;
