export const normalizePath = (path) => path.replace(/\/+$/, '') || '/';

export const navigateTo = (path) => {
  const next = normalizePath(path);
  if (normalizePath(window.location.pathname) !== next) {
    window.history.pushState({}, '', next);
    window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
  }
  window.scrollTo(0, 0);
};

export const handleRouteClick = (event, path) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) return;

  event.preventDefault();
  navigateTo(path);
};
