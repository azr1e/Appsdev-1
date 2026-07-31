import { useState } from "react";
import "./App.css";


const startingHabits: string[] = [
  "Drink water",
  "Move for 10 minutes",
  "Read a page",
];


const plantStages: string[] = ["🌱", "🌿", "🪴", "🌸"];

function App() {
  const [habits, setHabits] = useState<string[]>(startingHabits);
  const [checked, setChecked] = useState<string[]>([]); 
  const [newHabit, setNewHabit] = useState<string>("");
  const [daysCompleted, setDaysCompleted] = useState<number>(0);

  const doneCount = checked.length;
  const allDone = habits.length > 0 && doneCount === habits.length;

  
  function getPlantStage(): string {
    if (habits.length === 0) return plantStages[0];
    const percent = doneCount / habits.length;
    if (percent === 0) return plantStages[0];
    if (percent < 0.5) return plantStages[1];
    if (percent < 1) return plantStages[2];
    return plantStages[3];
  }

  function toggleHabit(habit: string) {
    if (checked.includes(habit)) {
      setChecked(checked.filter((item) => item !== habit));
    } else {
      setChecked([...checked, habit]);
    }
  }

  function addHabit() {
    if (newHabit.trim() === "") return;
    setHabits([...habits, newHabit.trim()]);
    setNewHabit("");
  }

  function startNewDay() {
    setDaysCompleted(daysCompleted + 1);
    setChecked([]);
  }

  return (
    <div className="page">
      <div className="card">
        <h1>My Little Garden</h1>
        <p className="subtitle">Check off your habits and watch the plant grow 🌱</p>

        <div className="plant">{getPlantStage()}</div>
        <p className="progress-text">
          {doneCount} / {habits.length} done today
        </p>

        <ul className="habit-list">
          {habits.map((habit) => (
            <li key={habit}>
              <label>
                <input
                  type="checkbox"
                  checked={checked.includes(habit)}
                  onChange={() => toggleHabit(habit)}
                />
                <span className={checked.includes(habit) ? "done" : ""}>
                  {habit}
                </span>
              </label>
            </li>
          ))}
        </ul>

        <div className="add-row">
          <input
            type="text"
            placeholder="Add a new habit..."
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
          />
          <button onClick={addHabit}>Add</button>
        </div>

        {allDone && (
          <button className="new-day-btn" onClick={startNewDay}>
            All done for today! Start a new day →
          </button>
        )}

        {daysCompleted > 0 && (
          <p className="streak">
            You've completed {daysCompleted} day{daysCompleted === 1 ? "" : "s"} so far. Nice work!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
