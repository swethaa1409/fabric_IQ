function PreviewCard({ image }) {
  return (
    <div className="card">
      <h2>🖼 Image Preview</h2>

      {image ? (
        <img
          src={image}
          alt="Preview"
          className="preview-image"
        />
      ) : (
        <div className="preview-placeholder">
          No image selected
        </div>
      )}
    </div>
  );
}

export default PreviewCard;