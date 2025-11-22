/**
 * Service pour interagir avec l'API Mathpix
 * Documentation: https://docs.mathpix.com/
 */

export interface MathpixResponse {
  text: string;
  latex?: string;
  mathml?: string;
  confidence?: number;
}

export interface MathpixError {
  error: string;
  message?: string;
}

/**
 * Convertit une image en texte mathématique via l'API Mathpix
 * @param imageFile - Le fichier image à convertir
 * @param appId - Votre App ID Mathpix
 * @param appKey - Votre App Key Mathpix
 * @returns La réponse de Mathpix avec le texte et LaTeX extrait
 */
export async function convertImageToMath(
  imageFile: File,
  appId: string,
  appKey: string
): Promise<MathpixResponse> {
  // Convertir le fichier en data URL (base64 avec préfixe)
  const dataUrl = await fileToDataUrl(imageFile);

  // Préparer les données pour l'API Mathpix en format JSON
  const body = JSON.stringify({
    src: dataUrl,
    formats: ['text', 'latex', 'mathml']
  });

  try {
    const response = await fetch('https://api.mathpix.com/v3/text', {
      method: 'POST',
      headers: {
        'app_id': appId,
        'app_key': appKey,
        'Content-Type': 'application/json',
      },
      body: body,
    });

    if (!response.ok) {
      const errorData: MathpixError = await response.json();
      throw new Error(errorData.error || `Erreur HTTP: ${response.status}`);
    }

    const data: MathpixResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Erreur inconnue lors de la conversion');
  }
}

/**
 * Convertit un fichier en data URL (base64 avec préfixe MIME)
 */
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Vérifie si un fichier est une image valide
 */
export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  return validTypes.includes(file.type);
}

