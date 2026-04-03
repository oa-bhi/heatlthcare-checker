import React, { useState } from 'react';

function App() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!symptoms) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('http://localhost:5000/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms })
      });

      const data = await res.json();
      setResult(data.result);
    } catch (error) {
      setResult("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.glassCard}>
        <h1 style={styles.title}>🩺 Symptom Checker</h1>
        <p style={styles.subtitle}>AI-powered health assistant</p>

        <input
          type="text"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="Enter symptoms (e.g. fever, chest pain)"
          style={styles.input}
        />

        <button onClick={handleSubmit} style={styles.button}>
          {loading ? "Analyzing..." : "Check Now"}
        </button>

        {loading && <p style={styles.loading}>Processing your symptoms...</p>}

        {result && (
          <div style={styles.resultBox}>
            <h3>🧠 AI Analysis</h3>
            <p style={{ whiteSpace: "pre-line" }}>{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    fontFamily: "Poppins, sans-serif"
  },
  glassCard: {
    backdropFilter: "blur(15px)",
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "20px",
    padding: "30px",
    width: "400px",
    color: "#fff",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.2)"
  },
  title: {
    marginBottom: "5px",
    fontSize: "28px"
  },
  subtitle: {
    marginBottom: "20px",
    fontSize: "14px",
    color: "#ccc"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    marginBottom: "15px",
    outline: "none",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #00c6ff, #0072ff)",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s"
  },
  loading: {
    marginTop: "10px",
    color: "#ddd"
  },
  resultBox: {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.1)",
    textAlign: "left"
  }
};

export default App;