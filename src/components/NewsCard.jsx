import { ExternalLink } from "lucide-react";
import { formatArticleDate } from "../utils/date.js";

export default function NewsCard({ article }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <img
        src={article.image}
        alt=""
        className="h-44 w-full object-cover"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src =
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80";
        }}
      />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <span>{article.source}</span>
          <span aria-hidden="true">/</span>
          <span>{article.category}</span>
        </div>
        <h3 className="line-clamp-3 text-lg font-semibold leading-snug text-slate-950 dark:text-white">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {article.description}
        </p>
        <dl className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-500 dark:text-slate-400">
          <div>
            <dt className="font-semibold text-slate-700 dark:text-slate-200">Author</dt>
            <dd>{article.author}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-700 dark:text-slate-200">Date</dt>
            <dd>{formatArticleDate(article.publishedAt)}</dd>
          </div>
        </dl>
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-200"
        >
          Read More
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
