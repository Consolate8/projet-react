import jsPDF from "jspdf";

interface PdfExportProps {
  solution: {
    explanation?: string;
    [key: string]: any;
  };
}

export default function PdfExport({ solution }: PdfExportProps) {
  const download = () => {
    try {
      const pdf = new jsPDF();
      pdf.text("Solution du problème :", 10, 10);
      
      if (solution.explanation) {
        // Diviser le texte en plusieurs lignes si nécessaire
        const lines = pdf.splitTextToSize(solution.explanation, 180);
        let y = 20;
        lines.forEach((line: string) => {
          if (y > 280) {
            pdf.addPage();
            y = 10;
          }
          pdf.text(line, 10, y);
          y += 7;
        });
      } else {
        pdf.text("Aucune explication disponible", 10, 20);
      }
      
      pdf.save("solution.pdf");
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
    }
  };

  return (
    <button onClick={download}>📄 Exporter en PDF</button>
  );
}
