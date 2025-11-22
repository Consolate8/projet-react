interface PdfExportProps {
  solution: any;
}

function PdfExport({ solution }: PdfExportProps) {
  const handleExport = () => {
    // Créer le contenu du PDF
    let content = "Solution Mathématique\n\n";
    
    if (solution.answer) {
      content += `Réponse: ${solution.answer}\n\n`;
    }

    if (solution.steps && solution.steps.length > 0) {
      content += "Étapes de résolution:\n\n";
      solution.steps.forEach((step: any, index: number) => {
        content += `${step.title || `Étape ${index + 1}`}\n`;
        if (step.description) {
          content += `${step.description}\n`;
        }
        if (step.calculation) {
          content += `${step.calculation}\n`;
        }
        content += "\n";
      });
    }

    // Créer un blob et télécharger
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "solution.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={handleExport} style={{ padding: "10px 20px", cursor: "pointer" }}>
        📄 Exporter la solution
      </button>
    </div>
  );
}

export default PdfExport;










