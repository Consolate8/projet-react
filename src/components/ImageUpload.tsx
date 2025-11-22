import { useState, useRef } from "react";

interface ImageUploadProps {
  setLatex: (latex: string) => void;
}

function ImageUpload({ setLatex }: ImageUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Veuillez sélectionner une image");
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'upload de l'image");
      }

      const data = await response.json();
      
      // Extraire le LaTeX du résultat
      if (data.latex) {
        setLatex(data.latex);
      } else if (data.text) {
        setLatex(data.text);
      } else {
        setError("Aucun LaTeX trouvé dans la réponse");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'upload");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Upload d'image</h2>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ marginBottom: "10px", display: "block" }}
      />
      <button onClick={handleUpload} disabled={!file || isLoading}>
        {isLoading ? "Traitement..." : "Envoyer"}
      </button>
      {error && (
        <div style={{ color: "red", marginTop: "10px" }}>{error}</div>
      )}
      {file && (
        <div style={{ marginTop: "10px" }}>
          <p>Fichier sélectionné: {file.name}</p>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;










