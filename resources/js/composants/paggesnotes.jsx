import { useState } from "react";
import AjouterNote from "../pages/ajoutnotes";
import ListeNotes from "../pages/mesnotes";

export default function PageNotes() {
  const [refresh, setRefresh] = useState(false);

  // Cette fonction sera appelée par AjouterNote quand une note est ajoutée
  function handleNoteAjoutee() {
    setRefresh(prev => !prev); // change la valeur pour forcer le rechargement
  }

  return (
    <div className="container mx-auto p-4">
      <AjouterNote onNoteAjoutee={handleNoteAjoutee} />
      <ListeNotes refresh={refresh} />
    </div>
  );
}
