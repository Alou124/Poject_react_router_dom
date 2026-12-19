import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Formulaire({ onaddArticle }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Périphériques");
  const [prix, setPrix] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();

  const onclicksubmit = (e) => {
    e.preventDefault();
    onaddArticle({ nom, categorie, prix: Number(prix), desc });
    navigate("/catalogue");
  };
  return (
    <div className="max-w-md mx-auto px-4 pt-10">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="font-bold text-xl mb-5">Ajouter un nouvel article</h2>

        <form onSubmit={onclicksubmit}>
          <div className="mb-4">
            <label className="block text-sm mb-2">Nom de l'article</label>
            <input
              type="text"
              required
              placeholder="Souris test"
              className="w-full border rounded-lg p-2"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-2">Catégorie</label>
            <select
              className="w-full border rounded-lg p-2"
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
            >
              <option>Périphériques</option>
              <option>Informatique</option>
              <option>Accessoires</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-2">Prix (en FCFA)</label>
            <input
              type="number"
              required
              min="0"
              placeholder="1200"
              className="w-full border rounded-lg p-2"
              value={prix}
              onChange={(e) => setPrix(e.target.value)}
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm mb-2">Description</label>
            <textarea
              rows="3"
              placeholder="Description..."
              className="w-full border rounded-lg p-2"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <div className="flex justify-end items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/catalogue")}
              className="text-gray-600"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg"
            >
              Enregistrer l'article
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}