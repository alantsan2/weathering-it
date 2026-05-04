import { getTier, getToday } from '../utils/tiers';

// HabitCard component
// Displays a single habit with its streak, weather tier, and buttons
function HabitCard(props) {
  var habit = props.habit;
  var onComplete = props.onComplete;
  var onDelete = props.onDelete;

  var tier = getTier(habit.streak);
  var alreadyDone = habit.lastCompleted === getToday();
  var barPct = Math.min(100, (habit.streak / tier.barMax) * 100);

  return (
    <div className="habit-card">

      <div className="card-top">
        <div className="habit-name">{habit.name}</div>
        <button className="btn-delete" onClick={() => onDelete(habit.id)}>✕</button>
      </div>

      <div className="card-weather">
        <div className="card-weather-icon">{tier.icon}</div>
        <div>
          <div className="card-tier-name">{tier.label}</div>
          <div className="card-streak">
            {habit.streak}<span> day streak</span>
          </div>
        </div>
      </div>

      <div className="streak-bar-bg">
        <div className="streak-bar-fill" style={{ width: barPct + '%' }} />
      </div>

      <div className="card-bottom">
        <button
          className="btn-complete"
          onClick={() => onComplete(habit.id)}
          disabled={alreadyDone}
        >
          {alreadyDone ? 'Done today!' : 'Complete Today'}
        </button>
      </div>

    </div>
  );
}

export default HabitCard;
