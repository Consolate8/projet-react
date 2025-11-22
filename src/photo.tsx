import axios from "axios";
import { useState, useRef } from "react";

interface ImageUploadProps {
  setLatex: (latex: string) => void;
}

export default function ImageUpload({ setLatex }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [problemText, setProblemText] = useState("");
  const [latex, setLatexLocal] = useState("");
  const [solution, setSolution] = useState<any>(null);
  const [isSolving, setIsSolving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleMenuClick = () => {
    console.log("Menu clicked");
  };

  const handleHistoryClick = () => {
    console.log("History clicked");
  };

  const handleScanClick = () => {
    cameraInputRef.current?.click();
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrawClick = () => {
    console.log("Draw clicked");
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setIsLoading(true);

    const form = new FormData();
    form.append("image", file);

    try {
      console.log("Upload de l'image en cours...");
      const res = await axios.post("http://localhost:5000/ocr", form);
      console.log("Réponse OCR reçue:", res.data);
      const extractedLatex = res.data.latex || res.data.text;
      
      if (extractedLatex) {
        console.log("LaTeX extrait:", extractedLatex);
        setLatexLocal(extractedLatex);
        setLatex(extractedLatex);
        setProblemText(extractedLatex);
        // Résoudre automatiquement après extraction
        console.log("Démarrage de la résolution...");
        await solveProblem(extractedLatex);
      } else {
        console.warn("Aucun LaTeX extrait de la réponse");
        alert("Aucun LaTeX n'a été extrait de l'image. Vérifiez que l'image contient une équation mathématique.");
      }
    } catch (error: any) {
      console.error("Erreur lors de l'upload:", error);
      const errorMessage = error.response?.data?.message || error.message || "Erreur lors de l'upload";
      alert(`Erreur: ${errorMessage}\n\nVérifiez que le backend est démarré sur http://localhost:5000`);
    } finally {
      setIsLoading(false);
    }
  };

  const solveProblem = async (latexToSolve: string) => {
    if (!latexToSolve) {
      console.log("Aucun LaTeX à résoudre");
      return;
    }
    
    setIsSolving(true);
    setSolution(null);
    
    try {
      console.log("Envoi de la requête de résolution avec:", latexToSolve);
      const res = await axios.post("http://localhost:5000/solve", { latex: latexToSolve });
      console.log("Réponse reçue:", res.data);
      setSolution(res.data);
    } catch (error: any) {
      console.error("Erreur lors de la résolution:", error);
      setSolution({
        error: error.response?.data?.message || error.message || "Erreur lors de la résolution",
        answer: null
      });
    } finally {
      setIsSolving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (problemText.trim()) {
      setLatexLocal(problemText);
      setLatex(problemText);
      await solveProblem(problemText);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden text-[#495057] dark:text-[#F8F9FA]">
      {/* Top App Bar */}
      <div className="flex items-center p-4">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <button
            onClick={handleMenuClick}
            className="flex items-center justify-center text-[#495057] dark:text-[#F8F9FA] hover:opacity-70 transition-opacity"
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
        <h2 className="flex-1 text-center text-lg font-bold">MathMind</h2>
        <div className="flex w-12 items-center justify-end">
          <button
            onClick={handleHistoryClick}
            className="flex items-center justify-center text-[#495057] dark:text-[#F8F9FA] hover:opacity-70 transition-opacity"
          >
            <span className="material-symbols-outlined text-3xl">history</span>
          </button>
        </div>
      </div>

      <main className="flex flex-1 flex-col items-center px-4 pt-8">
        {/* Headline and Body Text */}
        <h1 className="text-[32px] font-bold leading-tight tracking-tight text-center">
          Your AI Math Problem Solver
        </h1>
        <p className="mt-2 max-w-sm text-base font-normal leading-normal text-center text-gray-600 dark:text-gray-400">
          Snap a photo or type in your math problem to get instant, step-by-step solutions.
        </p>

        {/* Main CTA - Scan Button */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <button
            onClick={handleScanClick}
            disabled={isLoading}
            className="flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="material-symbols-outlined !text-7xl animate-spin">hourglass_empty</span>
            ) : (
              <span className="material-symbols-outlined !text-7xl">photo_camera</span>
            )}
          </button>
          <span className="text-base font-bold text-primary">
            {isLoading ? "Traitement en cours..." : "Scan a problem"}
          </span>
        </div>

        {/* Inputs cachés pour fichier et caméra */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={uploadImage}
          className="hidden"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture
          onChange={uploadImage}
          className="hidden"
        />

        {/* Secondary Action Buttons */}
        <div className="mt-8 flex w-full max-w-xs items-center justify-center gap-6">
          <button
            onClick={handleUploadClick}
            disabled={isLoading}
            className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl bg-gray-200/50 dark:bg-white/10 hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-2xl">upload_file</span>
            <span className="text-xs font-medium">Upload</span>
          </button>
          <button
            onClick={handleDrawClick}
            className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl bg-gray-200/50 dark:bg-white/10 hover:bg-gray-300/50 dark:hover:bg-white/20 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">draw</span>
            <span className="text-xs font-medium">Draw</span>
          </button>
        </div>

        {/* Preview de l'image */}
        {preview && (
          <div className="mt-6 w-full max-w-sm">
            <img src={preview} alt="Preview" className="w-full rounded-lg" />
          </div>
        )}

        {/* Affichage du LaTeX extrait */}
        {latex && (
          <div className="mt-6 w-full max-w-sm p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">📝 Equation détectée</h3>
            <div className="font-mono text-sm break-words">{latex}</div>
          </div>
        )}

        {/* Résolution en cours */}
        {isSolving && (
          <div className="mt-6 w-full max-w-sm p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-center">🧠 Résolution en cours...</p>
          </div>
        )}

        {/* Affichage de la solution */}
        {solution && !isSolving && (
          <div className="mt-6 w-full max-w-sm">
            {solution.error ? (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg mb-4">
                <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-400">❌ Erreur</h3>
                <p className="text-sm">{solution.error}</p>
                <p className="text-xs mt-2 text-gray-500">Vérifiez que le backend est démarré sur http://localhost:5000</p>
              </div>
            ) : (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mb-4">
                <h3 className="text-lg font-semibold mb-2">✅ Solution</h3>
                {solution.answer && (
                  <div className="mb-3">
                    <strong>Réponse:</strong> <span className="text-lg font-bold">{solution.answer}</span>
                  </div>
                )}
                {solution.explanation && (
                  <div className="mt-3">
                    <strong>Explication:</strong>
                    <p className="mt-2 text-sm whitespace-pre-wrap">{solution.explanation}</p>
                  </div>
                )}
                {!solution.answer && !solution.explanation && !solution.steps && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-600">Format de réponse inattendu. Données reçues:</p>
                    <pre className="text-xs mt-2 bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-auto">
                      {JSON.stringify(solution, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {solution.steps && solution.steps.length > 0 && (
              <div className="mt-4">
                <h4 className="font-semibold mb-3">Étapes de résolution:</h4>
                <div className="space-y-2">
                  {solution.steps.map((step: any, index: number) => (
                    <details key={index} className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                      <summary className="cursor-pointer font-medium">
                        {step.title || `Étape ${index + 1}`}
                      </summary>
                      <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                        {step.description && <p className="text-sm mb-2">{step.description}</p>}
                        {step.calculation && (
                          <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-900 p-2 rounded whitespace-pre-wrap">
                            {step.calculation}
                          </pre>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Text Input Field */}
        <div className="mt-8 w-full max-w-sm">
          <form onSubmit={handleSubmit} className="relative flex w-full flex-1 items-stretch">
            <input
              type="text"
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              disabled={isLoading}
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full border-gray-300 bg-background-light px-6 py-4 text-base font-normal leading-normal text-[#495057] placeholder:text-gray-400 focus:border-primary focus:ring-primary dark:border-gray-600 dark:bg-background-dark/80 dark:text-white dark:placeholder:text-gray-500 disabled:opacity-50"
              placeholder="Or type your problem here..."
            />
            <button
              type="submit"
              disabled={isLoading || !problemText.trim()}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center justify-center rounded-full px-5 text-primary hover:opacity-70 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">arrow_upward</span>
            </button>
          </form>
        </div>

        {/* Feature Snippets */}
        <div className="mt-12 w-full max-w-sm space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
              <span className="material-symbols-outlined">camera_enhance</span>
            </div>
            <div>
              <p className="font-medium">Instant photo solving</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Quickly solve problems with your camera.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
              <span className="material-symbols-outlined">checklist</span>
            </div>
            <div>
              <p className="font-medium">Detailed step-by-step guidance</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Understand the 'how' behind the answer.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
              <span className="material-symbols-outlined">calculate</span>
            </div>
            <div>
              <p className="font-medium">Covers multiple math subjects</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                From algebra and geometry to calculus.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-4 py-8">
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
          <a
            href="#"
            className="hover:text-primary transition-colors"
            onClick={(e) => {
              e.preventDefault();
              console.log("Privacy Policy clicked");
            }}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-primary transition-colors"
            onClick={(e) => {
              e.preventDefault();
              console.log("Terms of Service clicked");
            }}
          >
            Terms of Service
          </a>
        </div>
      </footer>
    </div>
  );
}
