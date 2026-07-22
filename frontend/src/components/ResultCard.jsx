function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="card">
        <h2>🤖 AI Inspection Result</h2>
        <p>No prediction yet</p>
      </div>
    );
  }

  const prediction = result.predictions[0];

  return (
    <div className="card">
      <h2>🤖 AI Inspection Result</h2>

      <div className="result-item">
        <span>Defect</span>
        <strong>{prediction.class}</strong>
      </div>

      <div className="result-item">
        <span>Confidence</span>
        <strong>{(prediction.confidence * 100).toFixed(2)}%</strong>
      </div>

      <div className="result-item">
        <span>Status</span>
        <span className="status-badge fail">
          DEFECT FOUND
        </span>
      </div>
    </div>
  );
}

export default ResultCard;