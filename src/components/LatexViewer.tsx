interface LatexViewerProps {
  latex: string;
}

function LatexViewer({ latex }: LatexViewerProps) {
  if (!latex) {
    return null;
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>LaTeX extrait</h2>
      <div
        style={{
          padding: "15px",
          backgroundColor: "#f5f5f5",
          borderRadius: "5px",
          border: "1px solid #ddd",
          fontFamily: "monospace",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {latex}
      </div>
    </div>
  );
}

export default LatexViewer;










