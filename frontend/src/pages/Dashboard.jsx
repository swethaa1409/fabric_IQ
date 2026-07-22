import { useState } from "react";
import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";
import FabricForm from "../components/FabricForm";
import HistoryTable from "../components/HistoryTable";

function Dashboard() {
  const [result, setResult] = useState(null);

  return (
    <div className="dashboard">

      <Navbar />

      <div className="container">
        <UploadBox setResult={setResult} />
        <ResultCard result={result} />
      </div>

      <div className="container">
        <FabricForm />
      </div>

      <div className="container">
        <HistoryTable />
      </div>

    </div>
  );
}

export default Dashboard;