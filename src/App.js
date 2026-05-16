import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  return (
    <div className="app-container">
      <h1>Quiz Number 2 ITPS205</h1>

      <div className="controls">
        <button className="btn btn-inc" onClick={() => setCount(c => c + 1)}>Increase</button>
        <button className="btn btn-dec" onClick={() => setCount(c => c - 1)}>Decrease</button>
        <button className="btn btn-reset" onClick={() => setCount(0)}>Reset</button>
      </div>

      <div className="counter-display">Count: {count}</div>
       <p>Try clicking up to 100 times!</p>
      {count >= 5 && <div className="goal-message"> Goal Reached!</div>}
      {count >= 50 && <div className="goal-message"> You're on fire! Keep it up!</div>}
      {count >= 100 && <div className="goal-message"> Di ka nya miss :D</div>}

      <div className="input-section">
        <input
          type="text"
          className="custom-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type ka dito..."
        />
        <p className="live-message">
          {message || "Lalabas dito tinype mo"}
        </p>
      </div>
    </div>
  );
}

export default App;