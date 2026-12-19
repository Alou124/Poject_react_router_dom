import { Link, useParams } from "react-router-dom";

export default function DetailsArticle({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id === Number(id));

  return (
    <div className="max-w-2xl mx-auto px-4 pt-10">
      <div className="bg-white rounded-xl shadow-sm p-8">
        {article ? (
          <>
            <span className="inline-block text-xs font-semibold uppercase text-green-600 bg-green-50 px-2 py-1 rounded">
              {article.categorie}
            </span>
            <h1 className="mt-4 text-3xl font-bold text-slate-900">
              {article.nom}
            </h1>
            <p className="mt-2 text-xl font-semibold text-green-600">
              {Number(article.prix).toLocaleString("fr-FR")} FCFA
            </p>
            <hr className="my-5 border-slate-200" />
            <p className="text-slate-600">
              {article.desc || "Aucune description."}
            </p>
          </>
        ) : (
          <p className="text-slate-600">Article introuvable.</p>
        )}
        <Link
          to="/catalogue"
          className="inline-block mt-8 text-sm font-semibold text-slate-900 hover:text-green-700"
        >
          ← Retour au catalogue
        </Link>
      </div>
    </div>
  );
}