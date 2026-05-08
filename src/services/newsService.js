const NEWS_CACHE_KEY = "iss-news-cache-v4";
const NEWS_CACHE_TTL = 15 * 60 * 1000;
const NEWS_API_URL = "https://newsapi.org/v2/top-headlines";
const GNEWS_API_URL = "https://gnews.io/api/v4/top-headlines";
const EVENT_REGISTRY_BREAKING_EVENTS_URL =
  "https://eventregistry.org/api/v1/event/getBreakingEvents";
const DEMO_NEWS_WARNING = "Using demo news because API key is missing or invalid.";
const NEWS_CATEGORIES = [
  "general",
  "business",
  "technology",
  "science",
  "health",
  "sports",
  "entertainment",
];

const DEFAULT_NEWS_IMAGE =
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80";

const DEMO_NEWS_ARTICLES = [
  {
    id: "demo-space-1",
    title: "ISS completes another high-speed pass over the Pacific",
    source: "Orbit Daily",
    author: "Maya Sharma",
    publishedAt: "2026-05-08T08:30:00Z",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
    description:
      "Mission watchers tracked the station as it crossed open ocean at orbital velocity, adding a fresh data point to the dashboard trajectory.",
    url: "#",
    category: "science",
  },
  {
    id: "demo-technology-1",
    title: "Satellite imaging teams test faster data pipelines",
    source: "Tech Ledger",
    author: "Nora Patel",
    publishedAt: "2026-05-08T07:55:00Z",
    image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&w=900&q=80",
    description:
      "New processing workflows aim to reduce the time between orbital collection and useful ground analysis for researchers.",
    url: "#",
    category: "technology",
  },
  {
    id: "demo-business-1",
    title: "Commercial space logistics market draws new investment",
    source: "Market Signal",
    author: "Evan Brooks",
    publishedAt: "2026-05-08T07:10:00Z",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    description:
      "Analysts say lower launch costs and demand for orbital services continue to shape the commercial space economy.",
    url: "#",
    category: "business",
  },
  {
    id: "demo-health-1",
    title: "Researchers study crew sleep patterns in microgravity",
    source: "Health Review",
    author: "Dr. Lina Morris",
    publishedAt: "2026-05-08T06:45:00Z",
    image: "https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?auto=format&fit=crop&w=900&q=80",
    description:
      "Space medicine teams are examining how orbital schedules affect rest, alertness, and long-duration mission readiness.",
    url: "#",
    category: "health",
  },
  {
    id: "demo-general-1",
    title: "Global observatories coordinate a night of skywatching",
    source: "World Desk",
    author: "Ari Coleman",
    publishedAt: "2026-05-08T06:20:00Z",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
    description:
      "Public astronomy groups are sharing live views, orbital predictions, and educational material for new stargazers.",
    url: "#",
    category: "general",
  },
  {
    id: "demo-sports-1",
    title: "Marathon organizers add weather satellite briefings",
    source: "Sports Wire",
    author: "Kai Rivera",
    publishedAt: "2026-05-08T05:40:00Z",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80",
    description:
      "Race planners are using improved forecast data to prepare hydration, safety, and pacing guidance for runners.",
    url: "#",
    category: "sports",
  },
  {
    id: "demo-entertainment-1",
    title: "New documentary follows life aboard orbital labs",
    source: "Culture Now",
    author: "Sofia Martin",
    publishedAt: "2026-05-08T05:05:00Z",
    image: "https://images.unsplash.com/photo-1517976547714-720226b864c1?auto=format&fit=crop&w=900&q=80",
    description:
      "The series blends astronaut interviews, mission footage, and classroom-friendly explanations of station science.",
    url: "#",
    category: "entertainment",
  },
  {
    id: "demo-science-2",
    title: "Solar activity watch continues after minor radio bursts",
    source: "Science Bulletin",
    author: "Hannah Lee",
    publishedAt: "2026-05-08T04:35:00Z",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    description:
      "Forecasters are monitoring space weather conditions while satellite operators review routine resilience checks.",
    url: "#",
    category: "science",
  },
  {
    id: "demo-technology-2",
    title: "AI tools help summarize mission telemetry for analysts",
    source: "Automation Brief",
    author: "Priya Nair",
    publishedAt: "2026-05-08T03:50:00Z",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    description:
      "Engineering teams are testing assistants that surface anomalies and produce readable shift summaries from live data.",
    url: "#",
    category: "technology",
  },
  {
    id: "demo-business-2",
    title: "Earth observation startups expand climate data services",
    source: "Finance Monitor",
    author: "Noah Grant",
    publishedAt: "2026-05-08T03:15:00Z",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    description:
      "Customers in agriculture, insurance, and infrastructure are buying more frequent geospatial insights.",
    url: "#",
    category: "business",
  },
];

export function readCachedNews({ allowExpired = false } = {}) {
  try {
    const cachedValue = localStorage.getItem(NEWS_CACHE_KEY);

    if (!cachedValue) {
      return null;
    }

    const cached = JSON.parse(cachedValue);
    const isFresh = Date.now() - cached.timestamp < NEWS_CACHE_TTL;

    if (!isFresh && !allowExpired) {
      return null;
    }

    return {
      ...cached,
      isFresh,
    };
  } catch {
    return null;
  }
}

export function writeCachedNews({ articles, warning = "", isDemo = false }) {
  if (isDemo) {
    return;
  }

  localStorage.setItem(
    NEWS_CACHE_KEY,
    JSON.stringify({
      articles,
      warning,
      isDemo,
      timestamp: Date.now(),
    }),
  );
}

function getDemoNewsResult() {
  return {
    articles: DEMO_NEWS_ARTICLES,
    warning: DEMO_NEWS_WARNING,
    isDemo: true,
  };
}

function isUrl(value) {
  try {
    return Boolean(new URL(value));
  } catch {
    return false;
  }
}

function normalizeNewsApiArticle(article, category) {
  return {
    id: article.url || `${article.title}-${article.publishedAt}`,
    title: article.title || "Untitled story",
    source: article.source?.name || "Unknown source",
    author: article.author || "Unknown author",
    publishedAt: article.publishedAt || new Date().toISOString(),
    image: article.urlToImage || DEFAULT_NEWS_IMAGE,
    description: article.description || "No short description is available for this article.",
    url: article.url || "#",
    category,
  };
}

function normalizeGNewsArticle(article) {
  return {
    id: article.url || `${article.title}-${article.publishedAt}`,
    title: article.title || "Untitled story",
    source: article.source?.name || "GNews",
    author: article.source?.name || "GNews",
    publishedAt: article.publishedAt || new Date().toISOString(),
    image: article.image || DEFAULT_NEWS_IMAGE,
    description: article.description || "No short description is available for this article.",
    url: article.url || "#",
    category: "technology",
  };
}

async function parseJsonResponse(response, fallbackMessage) {
  const text = await response.text();

  try {
    const data = JSON.parse(text);

    if (!response.ok || data.status === "error" || data.error || data.errors) {
      const errorMessage = Array.isArray(data.errors) ? data.errors.join(" ") : data.message || data.error;
      throw new Error(errorMessage || fallbackMessage);
    }

    return data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      const preview = text.trim().slice(0, 120) || "empty response";
      throw new Error(`${fallbackMessage} Non-JSON response: ${preview}`);
    }

    throw error;
  }
}

async function fetchGNewsArticles(apiKey) {
  const url = new URL(GNEWS_API_URL);
  url.searchParams.set("category", "technology");
  url.searchParams.set("lang", "en");
  url.searchParams.set("max", "10");
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url.toString());
  const data = await parseJsonResponse(response, "Unable to load GNews articles.");
  const articles = Array.isArray(data.articles) ? data.articles.map(normalizeGNewsArticle) : [];

  if (!articles.length) {
    throw new Error("GNews returned no articles.");
  }

  return articles.sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt));
}

function getEventRegistryText(value, fallback = "") {
  if (!value) {
    return fallback;
  }

  if (typeof value === "string") {
    return value;
  }

  return value.eng || value.en || Object.values(value)[0] || fallback;
}

function getEventRegistryCategory(item) {
  const category = item.categories?.[0] || item.category || item.categoryUri;
  const label = getEventRegistryText(category?.label || category?.name || category, "general");
  const normalizedLabel = label.toLowerCase();

  if (normalizedLabel.includes("business")) return "business";
  if (normalizedLabel.includes("technology") || normalizedLabel.includes("tech")) return "technology";
  if (normalizedLabel.includes("science") || normalizedLabel.includes("space")) return "science";
  if (normalizedLabel.includes("health")) return "health";
  if (normalizedLabel.includes("sport")) return "sports";
  if (normalizedLabel.includes("entertainment")) return "entertainment";

  return "general";
}

function getEventRegistryDescription(item) {
  const summary = getEventRegistryText(item.summary || item.description);

  if (summary) {
    return summary;
  }

  if (item.body) {
    return `${item.body.slice(0, 180)}${item.body.length > 180 ? "..." : ""}`;
  }

  if (Array.isArray(item.concepts) && item.concepts.length) {
    const concepts = item.concepts
      .slice(0, 5)
      .map((concept) => getEventRegistryText(concept.label || concept.title || concept.uri))
      .filter(Boolean)
      .join(", ");

    if (concepts) {
      return `Breaking event related to ${concepts}.`;
    }
  }

  return "No short description is available for this breaking event.";
}

function normalizeEventRegistryItem(item) {
  const title = getEventRegistryText(item.title || item.eventTitle || item.name, "Untitled breaking event");
  const source =
    getEventRegistryText(item.source?.title || item.source?.name || item.source?.uri || item.source) ||
    "Event Registry";
  const publishedAt = item.dateTimePub || item.dateTime || item.eventDate || item.date || new Date().toISOString();
  const category = getEventRegistryCategory(item);
  const url = item.url || item.shareUrl || item.eventUrl || "#";

  return {
    id: item.uri || item.url || `${title}-${publishedAt}`,
    title,
    source,
    author: item.authors?.[0]?.name || item.author || "Event Registry",
    publishedAt,
    image: item.image || item.source?.image || item.source?.thumbImage || DEFAULT_NEWS_IMAGE,
    description: getEventRegistryDescription(item),
    url,
    category,
  };
}

function extractEventRegistryItems(data) {
  const directItems =
    data.breakingEvents ||
    data.events?.results ||
    data.events ||
    data.results ||
    data.data?.breakingEvents ||
    data.data?.events ||
    [];

  const items = Array.isArray(directItems) ? directItems : Object.values(directItems);

  return items.flatMap((item) => {
    const relatedArticles = item.articles?.results || item.articles || item.stories || [];

    if (Array.isArray(relatedArticles) && relatedArticles.length) {
      return relatedArticles.map((article) => ({
        ...article,
        categories: article.categories || item.categories,
        eventTitle: article.title || item.title,
      }));
    }

    return item;
  });
}

async function fetchEventRegistryArticles(endpoint) {
  const url = new URL(endpoint);

  if (!url.searchParams.has("breakingEventsCount")) {
    url.searchParams.set("breakingEventsCount", "30");
  }

  const response = await fetch(url.toString());
  const data = await parseJsonResponse(response, "Unable to load Event Registry breaking events.");

  const articles = extractEventRegistryItems(data).map(normalizeEventRegistryItem);

  if (!articles.length) {
    throw new Error("Event Registry returned no breaking events.");
  }

  return articles.sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt));
}

async function fetchNewsApiArticles(apiKey) {
  const requests = NEWS_CATEGORIES.map(async (category) => {
    const url = new URL(NEWS_API_URL);
    url.searchParams.set("country", "us");
    url.searchParams.set("category", category);
    url.searchParams.set("pageSize", "10");
    url.searchParams.set("apiKey", apiKey);

    const response = await fetch(url.toString());
    const data = await parseJsonResponse(response, "Unable to load latest news articles.");

    return data.articles.map((article) => normalizeNewsApiArticle(article, category));
  });

  const settledRequests = await Promise.allSettled(requests);
  const articles = settledRequests
    .filter((request) => request.status === "fulfilled")
    .flatMap((request) => request.value);

  if (!articles.length) {
    const rejectedRequest = settledRequests.find((request) => request.status === "rejected");
    throw rejectedRequest?.reason || new Error("Unable to load latest news articles.");
  }

  const uniqueArticles = Array.from(
    new Map(articles.map((article) => [article.url || article.title, article])).values(),
  );

  return uniqueArticles.sort((first, second) => new Date(second.publishedAt) - new Date(first.publishedAt));
}

export async function fetchNewsArticles(newsCredential) {
  if (!newsCredential || newsCredential.includes("YOUR_API_KEY")) {
    return getDemoNewsResult();
  }

  try {
    const articles = isUrl(newsCredential)
      ? await fetchEventRegistryArticles(newsCredential)
      : await fetchGNewsArticles(newsCredential);

    return {
      articles,
      warning: "",
      isDemo: false,
    };
  } catch {
    return getDemoNewsResult();
  }
}

export function getDemoNewsWarning() {
  return DEMO_NEWS_WARNING;
}

export function getNewsCategories() {
  return NEWS_CATEGORIES;
}
