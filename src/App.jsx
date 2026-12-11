import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [textcase, setTextCase] = useState("");

  const inputvalue = (event) => {
    const getvalue = event.target.value;
    setText(getvalue);
  };

  return (
    <>
      <main className="converter-card">
        <header className="converter-header">
          <h1>Text Case Converter</h1>
        </header>

        <div className="converter-body">
          <div className="input-group">
            {/* <label for="text-input" className="sr-only">Enter text</label> */}
            <input
              type="text"
              id="text-input"
              className="text-input"
              placeholder="Enter text here..."
              onChange={inputvalue}
            />
          </div>

          <div className="button-group">
            <button
              type="button"
              id="upper-btn"
              className="btn btn-primary"
              onClick={() => {
                setTextCase("uppercase");
              }}
            >
              UPPERCASE
            </button>
            <button
              type="button"
              id="lower-btn"
              className="btn btn-secondary"
              onClick={() => {
                setTextCase("lowerCase");
              }}
            >
              lowercase
            </button>
          </div>

          <section className="result-section" aria-live="polite">
            <div
              id="result-box"
              className="result-box"
              style={{ textTransform: textcase }}
            >
              Result: {text}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
