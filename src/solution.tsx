import axios from "axios";
import { useState } from "react";

interface SolutionViewerProps {
  latex: string;
  setSolution: (solution: any) => void;
}

export default function SolutionViewer({ latex, setSolution }: SolutionViewerProps) {
  const [solutionData, setSolutionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const solve = async () => {
    if (!latex) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await axios.post("http://localhost:5000/solve", { latex });
      setSolutionData(res.data);
      setSolution(res.data);
    } catch (error) {
      setError("Erreur lors de la résolution");
      console.error("Erreur lors de la résolution:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!latex) {
    return null;
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={solve} disabled={!latex || isLoading} style={{ marginBottom: "20px", padding: "10px 20px", cursor: "pointer" }}>
        {isLoading ? "Résolution en cours..." : "Résoudre 🧠"}
      </button>

      {isLoading && (
        <div style={{ padding: "15px", backgroundColor: "#f0f0f0", borderRadius: "5px" }}>
          <p>Calcul en cours...</p>
        </div>
      )}

      {error && (
        <div style={{ padding: "15px", backgroundColor: "#ffebee", borderRadius: "5px", color: "red", marginTop: "10px" }}>
          {error}
        </div>
      )}

      {solutionData && !isLoading && (
        <div style={{ marginTop: "20px" }}>
          <h2>Solution</h2>
          {solutionData.answer && (
            <div
              style={{
                padding: "15px",
                backgroundColor: "#e8f5e9",
                borderRadius: "5px",
                marginBottom: "10px",
                marginTop: "10px",
              }}
            >
              <strong>Réponse:</strong> {solutionData.answer}
            </div>
          )}
          {solutionData.explanation && (
            <div
              style={{
                padding: "15px",
                backgroundColor: "#f5f5f5",
                borderRadius: "5px",
                marginTop: "10px",
              }}
            >
              <strong>Explication:</strong>
              <p style={{ marginTop: "10px", whiteSpace: "pre-wrap" }}>{solutionData.explanation}</p>
            </div>
          )}
          {solutionData.steps && solutionData.steps.length > 0 && (
            <div style={{ marginTop: "20px" }}>
              <h3>Étapes de résolution:</h3>
              {solutionData.steps.map((step: any, index: number) => (
                <details key={index} style={{ marginBottom: "10px", marginTop: "10px" }}>
                  <summary style={{ cursor: "pointer", fontWeight: "bold", padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "5px" }}>
                    {step.title || `Étape ${index + 1}`}
                  </summary>
                  <div style={{ padding: "10px", backgroundColor: "#f9f9f9", marginTop: "5px", borderRadius: "5px" }}>
                    {step.description && <p style={{ marginBottom: "10px" }}>{step.description}</p>}
                    {step.calculation && (
                      <pre style={{ fontFamily: "monospace", whiteSpace: "pre-wrap", backgroundColor: "#fff", padding: "10px", borderRadius: "3px" }}>
                        {step.calculation}
                      </pre>
                    )}
                  </div>
                </details>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
