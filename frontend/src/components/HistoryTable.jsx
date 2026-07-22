function HistoryTable() {
  const history = [
    {
      id: "001",
      fabric: "Cotton",
      defect: "Hole",
      confidence: "96%",
      status: "Accepted",
      date: "22-07-2026",
    },
    {
      id: "002",
      fabric: "Denim",
      defect: "Tear",
      confidence: "91%",
      status: "Rejected",
      date: "22-07-2026",
    },
  ];

  return (
    <div className="card history-card">
      <h2>📋 Inspection History</h2>

      <table className="history-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Fabric</th>
            <th>Defect</th>
            <th>Confidence</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.fabric}</td>
              <td>{item.defect}</td>
              <td>{item.confidence}</td>
              <td>{item.status}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HistoryTable;