import { useState } from "react";
import axios from "axios";
import PreviewCard from "./PreviewCard";

function UploadBox({ setResult, history, setHistory }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  

  function handleImage(e) {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function detectDefect() {
    if (!image) {
      alert("Please choose an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Backend Connection Failed");
    }
  }

  return (
    <>
      <div className="card">
        <h2>📤 Upload Fabric Image</h2>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <br />
        <br />

        <button
          className="btn"
          onClick={detectDefect}
        >
          Detect Defect
        </button>
      </div>

      <PreviewCard image={preview} />
    </>
  );
}

export default UploadBox;