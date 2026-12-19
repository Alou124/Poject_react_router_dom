import { Link, Route, Routes } from "react-router-dom";
import Formulaire from "./Formulaire";
import DetailsArticle from "./DetailsArticle";

function Liste({ articles }) {
  return (
    <div className="max-w-5xl mx-auto px-4 pt-6">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-2xl text-slate-900">Notre Catalogue</h1>
        <Link to="/catalogue/formulaire">
          <button className="bg-green-800 hover:bg-green-700 text-white px-5 py-3 rounded-lg">
            + Nouvel article
          </button>
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.map((a) => (
          <div key={a.id} className="bg-white rounded-xl shadow-sm p-5">
            <span className="inline-block text-xs font-semibold uppercase text-green-600 bg-green-50 px-2 py-1 rounded">
              {a.categorie}
            </span>

            <h2 className="mt-4 text-lg font-bold text-slate-900">{a.nom}</h2>

            <p className="mt-2 text-sm text-slate-600">
              {Number(a.prix).toLocaleString("fr-FR")} FCFA
            </p>

            <Link to={`/catalogue/article/${a.id}`}>
              <button className="mt-4 w-full bg-slate-900 hover:bg-green-800 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
                Voir les détails
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Catalogue({ articles, ajouterArticle }) {
  return (
    <Routes>
      <Route path="/" element={<Liste articles={articles} />} />
      <Route
        path="formulaire"
        element={<Formulaire onaddArticle={ajouterArticle} />}
      />
      <Route
        path="article/:id"
        element={<DetailsArticle articles={articles} />}
      />
    </Routes>
  );
}