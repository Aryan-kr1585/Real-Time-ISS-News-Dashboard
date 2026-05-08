import { Activity, AlertTriangle, Gauge, MapPin, Navigation, Radio, Users } from "lucide-react";
import { useMemo, useState } from "react";
import AstronautList from "../components/AstronautList.jsx";
import DashboardHeader from "../components/DashboardHeader.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import MetricCard from "../components/MetricCard.jsx";
import NewsCard from "../components/NewsCard.jsx";
import NewsControls from "../components/NewsControls.jsx";
import Chatbot from "../chatbot/Chatbot.jsx";
import NewsDistributionChart from "../charts/NewsDistributionChart.jsx";
import SpeedChart from "../charts/SpeedChart.jsx";
import { useToast } from "../context/ToastContext.jsx";
import useISS from "../hooks/useISS.js";
import useNews from "../hooks/useNews.js";
import ISSMap from "../map/ISSMap.jsx";
import { formatDateTime } from "../utils/date.js";

function sortArticles(articles, sortBy) {
  const sortedArticles = [...articles];

  if (sortBy === "date-asc") {
    return sortedArticles.sort((first, second) => new Date(first.publishedAt) - new Date(second.publishedAt));
  }

  if (sortBy === "source") {
    return sortedArticles.sort((first, second) => first.source.localeCompare(second.source));
  }

  return sortedArticles.sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt));
}

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [activeCategory, setActiveCategory] = useState("");
  const { addToast } = useToast();

  const iss = useISS();
  const news = useNews();

  const filteredArticles = useMemo(() => {
    const lowerSearch = search.toLowerCase();
    const filtered = news.articles.filter((article) => {
      const matchesCategory = activeCategory ? article.category === activeCategory : true;
      const searchableText = [
        article.title,
        article.source,
        article.author,
        article.description,
        article.category,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(lowerSearch);
    });

    return sortArticles(filtered, sortBy);
  }, [activeCategory, news.articles, search, sortBy]);

  async function refreshISS() {
    const success = await iss.refresh();
    addToast({
      title: success ? "ISS data refreshed" : "ISS refresh failed",
      message: success ? "Live position and crew data are up to date." : iss.error || iss.astronautError,
      type: success ? "success" : "error",
    });
  }

  async function refreshNews() {
    const success = await news.refresh();
    addToast({
      title: success ? "News refreshed" : "News refresh failed",
      message: success ? "Latest articles are now loaded." : news.error,
      type: success ? "success" : "error",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <DashboardHeader
        issRefreshing={iss.isRefreshing}
        newsRefreshing={news.isRefreshing}
        onRefreshISS={refreshISS}
        onRefreshNews={refreshNews}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {iss.loading ? (
            <>
              <LoadingSkeleton className="h-32" />
              <LoadingSkeleton className="h-32" />
              <LoadingSkeleton className="h-32" />
              <LoadingSkeleton className="h-32" />
            </>
          ) : (
            <>
              <MetricCard
                icon={MapPin}
                label="Latitude"
                value={iss.currentPosition ? iss.currentPosition.latitude.toFixed(4) : "--"}
                helper="Current orbital coordinate"
                accent="text-cyan-600"
              />
              <MetricCard
                icon={Navigation}
                label="Longitude"
                value={iss.currentPosition ? iss.currentPosition.longitude.toFixed(4) : "--"}
                helper="Updated every 15 seconds"
                accent="text-emerald-600"
              />
              <MetricCard
                icon={Gauge}
                label="Speed"
                value={
                  iss.currentPosition?.speed !== null && iss.currentPosition?.speed !== undefined
                    ? `${Math.round(iss.currentPosition.speed).toLocaleString()} km/h`
                    : "Calculating..."
                }
                helper="Calculated with Haversine distance"
                accent="text-amber-600"
              />
              <MetricCard
                icon={Activity}
                label="Tracked positions"
                value={iss.positionHistory.length.toLocaleString()}
                helper={iss.updatedAt ? `Last update ${formatDateTime(iss.updatedAt)}` : "Waiting for signal"}
                accent="text-rose-600"
              />
            </>
          )}
        </section>

        {iss.warning ? (
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{iss.warning}</span>
          </div>
        ) : null}

        {iss.error ? <ErrorState message={iss.error} onRetry={refreshISS} /> : null}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <ISSMap position={iss.currentPosition} trajectory={iss.positionHistory.slice(-15)} />

          <div className="flex flex-col gap-4">
            <MetricCard
              icon={Radio}
              label="Nearest location"
              value={iss.currentPosition?.nearestLocation || "Locating"}
              helper="Estimated from nearby reference cities"
              accent="text-cyan-600"
            />
            <MetricCard
              icon={Users}
              label="Crew count"
              value={iss.astronautLoading ? "Loading" : `${iss.astronauts.length} people`}
              helper="Currently reported in space"
              accent="text-emerald-600"
            />
            <AstronautList
              astronauts={iss.astronauts}
              error={iss.astronautError}
              loading={iss.astronautLoading}
              onRetry={iss.refresh}
            />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <SpeedChart data={iss.speedHistory} loading={iss.loading} />
          <NewsDistributionChart
            activeCategory={activeCategory}
            articles={news.articles}
            loading={news.loading}
            onCategorySelect={(category) =>
              setActiveCategory((currentCategory) => (currentCategory === category ? "" : category))
            }
          />
        </section>

        <section className="flex flex-col gap-4">
          <NewsControls
            activeCategory={activeCategory}
            isRefreshing={news.isRefreshing}
            onClearCategory={() => setActiveCategory("")}
            onRefresh={refreshNews}
            onSearchChange={setSearch}
            onSortChange={setSortBy}
            search={search}
            sortBy={sortBy}
          />

          {news.warning ? (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{news.warning}</span>
            </div>
          ) : null}

          {news.error ? <ErrorState message={news.error} onRetry={refreshNews} /> : null}

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
            <span>
              Showing {filteredArticles.length} of {news.articles.length} articles
            </span>
            {news.lastUpdated ? (
              <span>
                {news.fromCache ? "Cached" : "Updated"} {formatDateTime(news.lastUpdated)}
              </span>
            ) : null}
          </div>

          {news.loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <LoadingSkeleton key={index} className="h-[440px]" />
              ))}
            </div>
          ) : filteredArticles.length ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.slice(0, 30).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-panel dark:border-slate-800 dark:bg-slate-900">
              <p className="text-lg font-semibold text-slate-950 dark:text-white">No articles match this view.</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try clearing the search or selecting another chart category.
              </p>
            </div>
          )}
        </section>
      </main>

      <Chatbot
        articles={news.articles}
        astronauts={iss.astronauts}
        position={iss.currentPosition}
        positionCount={iss.positionHistory.length}
        trajectory={iss.positionHistory.slice(-15)}
      />
    </div>
  );
}
