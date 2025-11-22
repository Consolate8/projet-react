import { useEffect } from "react";
import ImageUpload from "./photo";

function App() {
  useEffect(() => {
    fetch("http://localhost:5000/")//
    // http://127.0.0.1:5000/api/endpoint")//"http://localhost:5000/api/user")
      .then(res => res.json())
      .then(data => {
        console.log(data);
      })
      .catch(error => {
        console.error("Erreur lors de la récupération des données utilisateur:", error);
      });
  }, []);

  return (
    <ImageUpload setLatex={() => {}} />
  );
}

export default App;
