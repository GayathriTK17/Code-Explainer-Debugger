import { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("explanation");
  const [error, setError] = useState("");

  const analyzeCode = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
      setActiveTab("explanation");
    } catch (err) {
      setError("Something went wrong. Check your backend or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <div className="header-top">
          <div className="header-icon">🔍</div>
          <h1>Code Explainer</h1>
        </div>
        <p>Paste any code — get instant explanation, bugs & improvements</p>
      </div>

      <div className="input-card">
        <div className="input-label">Your Code</div>
        <textarea
          className="code-input"
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className="analyze-btn" onClick={analyzeCode} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Code"}
        </button>
        {error && <p className="error">{error}</p>}
      </div>

      {result && (
        <div className="output-section">
          <div>
            <span className="language-pill">
              <span className="language-dot"></span>
              {result.language}
            </span>
          </div>

          <div className="tabs">
            {["explanation", "bugs", "improvements"].map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "explanation" && "Explanation"}
                {tab === "bugs" && `Bugs (${result.bugs.length})`}
                {tab === "improvements" && `Tips (${result.improvements.length})`}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === "explanation" && (
              <p className="explanation-text">{result.explanation}</p>
            )}

            {activeTab === "bugs" && (
              result.bugs.length === 0 ? (
                <p className="no-issues">No bugs found — looks good!</p>
              ) : (
                result.bugs.map((bug, i) => (
                  <div className="card" key={i}>
                    <div className="card-row">
                      <span className="badge badge-issue">Issue</span>
                      <span className="card-text">{bug.issue}</span>
                    </div>
                    <div className="card-row">
                      <span className="badge badge-fix">Fix</span>
                      <span className="card-text">{bug.fix}</span>
                    </div>
                  </div>
                ))
              )
            )}

            {activeTab === "improvements" && (
              result.improvements.length === 0 ? (
                <p className="no-issues">Code looks clean!</p>
              ) : (
                <ul className="improvements-list">
                  {result.improvements.map((tip, i) => (
                    <li key={i}>
                      <span className="tip-icon">—</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;