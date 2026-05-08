import { useCallback, useEffect, useState } from "react";
import { fetchNewsArticles, readCachedNews, writeCachedNews } from "../services/newsService.js";

export default function useNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [fromCache, setFromCache] = useState(false);
  const [isDemo, setIsDemo] = useState(false);

  const loadNews = useCallback(async ({ force = false } = {}) => {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY;
    console.log("News API key exists:", Boolean(apiKey));

    setIsRefreshing(true);
    setLoading((currentLoading) => currentLoading || !articles.length);

    try {
      if (!force) {
        const cachedNews = readCachedNews();

        if (cachedNews) {
          setArticles(cachedNews.articles);
          setLastUpdated(cachedNews.timestamp);
          setFromCache(true);
          setIsDemo(Boolean(cachedNews.isDemo));
          setWarning(cachedNews.warning || "");
          setError("");
          return true;
        }
      }

      const latestNews = await fetchNewsArticles(apiKey);
      writeCachedNews(latestNews);
      setArticles(latestNews.articles);
      setLastUpdated(Date.now());
      setFromCache(false);
      setIsDemo(latestNews.isDemo);
      setWarning(latestNews.warning);
      setError("");
      return true;
    } catch (requestError) {
      const staleNews = readCachedNews({ allowExpired: true });

      if (staleNews?.articles?.length) {
        setArticles(staleNews.articles);
        setLastUpdated(staleNews.timestamp);
        setFromCache(true);
        setIsDemo(Boolean(staleNews.isDemo));
        setWarning(staleNews.warning || "");
      }

      setError(requestError.message || "Unable to load news articles.");
      return false;
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [articles.length]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  const refresh = useCallback(() => loadNews({ force: true }), [loadNews]);

  return {
    articles,
    error,
    fromCache,
    isDemo,
    isRefreshing,
    lastUpdated,
    loading,
    refresh,
    warning,
  };
}
