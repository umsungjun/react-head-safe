// Drops the query string and hash so links like ?utm_source=x share one canonical URL
export const getPageUrl = () =>
  window.location.origin + window.location.pathname;
