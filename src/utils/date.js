function toDate(timestamp) {
  return new Date(timestamp < 1_000_000_000_000 ? timestamp * 1000 : timestamp);
}

export function formatTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(toDate(timestamp));
}

export function formatDateTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(toDate(timestamp));
}

export function formatArticleDate(dateValue) {
  if (!dateValue) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(new Date(dateValue));
}
