import { useState } from "react";

function FabricForm() {
  const [fabric, setFabric] = useState("");
  const [batch, setBatch] = useState("");
  const [material, setMaterial] = useState("");
  const [operator, setOperator] = useState("");
  const [date, setDate] = useState("");

  function saveInspection() {
    const data = {
      fabric,
      batch,
      material,
      operator,
      date,
    };

    console.log(data);
    alert("Inspection Saved Successfully!");
  }

  return (
    <div className="card">

      <h2>🧵 Fabric Information</h2>

      <div className="form-group">
        <label>Fabric Name</label>
        <input
          type="text"
          placeholder="Cotton Fabric"
          value={fabric}
          onChange={(e) => setFabric(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Batch Number</label>
        <input
          type="text"
          placeholder="BT-1001"
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Material</label>
        <input
          type="text"
          placeholder="100% Cotton"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Operator Name</label>
        <input
          type="text"
          placeholder="John"
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Inspection Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button className="btn" onClick={saveInspection}>
        Save Inspection
      </button>

    </div>
  );
}

export default FabricForm;