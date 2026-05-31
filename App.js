import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  return (
    <div className="container">

      <div className="card">

        <h1>🚀 Job Application Portal</h1>

        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: `${step * 25}%` }}
          ></div>
        </div>

        {step === 1 && (
          <>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Phone Number" />

            <button onClick={() => setStep(2)}>
              Next
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input type="text" placeholder="Skills" />
            <input type="text" placeholder="Experience" />

            <button onClick={() => setStep(3)}>
              Next
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <input type="file" />
            <input type="text" placeholder="Portfolio Link" />

            <button onClick={() => setStep(4)}>
              Submit
            </button>
          </>
        )}

        {step === 4 && (
          <div className="success">
            <h2>✅ Application Submitted</h2>
            <p>Thank you for applying!</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default App;