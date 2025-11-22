import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";

interface LatexViewerProps {
  latex: string;
}

export default function LatexViewer({ latex }: LatexViewerProps) {
  return (
    <div>
      <h3>📝 Equation détectée</h3>
      {latex ? <BlockMath math={latex} /> : "Aucune équation détectée"}
    </div>
  );
}
