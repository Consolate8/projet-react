import { useState, useEffect } from "react";

interface SolutionViewerProps {
  latex: string;
  setSolution: (solution: any) => void;
}

function SolutionViewer({ latex, setSolution }: SolutionViewerProps) {
  const [solutionData, setSolutionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!latex) {
      setSolutionData(null);
      setSolution(null);
      return;
    }

    const fetchSolution = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("http://localhost:5000/solve", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ latex }),
        });

        if (!response.ok) {
          throw new Error("Erreur lors de la résolution");
        }

        const data = await response.json();
        setSolutionData(data);
        setSolution(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la résolution");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    // Délai pour éviter trop de requêtes
    const timeoutId = setTimeout(() => {
      fetchSolution();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [latex, setSolution]);

  if (!latex) {
    return null;
  }

  if (isLoading) {
    return (
      <div style={{ marginBottom: "20px" }}>
        <h2>Solution</h2>
        <p>Calcul en cours...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ marginBottom: "20px" }}>
        <h2>Solution</h2>
        <div style={{ color: "red" }}>{error}</div>
      </div>
    );
  }

  if (!solutionData) {
    return null;
  }

  return (
    <div style={{ marginBottom: "20px" }}>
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
            marginBottom: "10px",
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
      {solutionData && !solutionData.answer && !solutionData.explanation && !solutionData.steps && (
        <div style={{ padding: "15px", backgroundColor: "#fff3cd", borderRadius: "5px", marginTop: "10px" }}>
          <p>Aucune solution disponible. Format de réponse inattendu.</p>
          <pre style={{ marginTop: "10px", fontSize: "12px", overflow: "auto" }}>
            {JSON.stringify(solutionData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default SolutionViewer;


