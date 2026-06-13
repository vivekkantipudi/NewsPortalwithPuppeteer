/**
 * Simple hash-based router for the News Portal.
 * Supports routes: #/articles, #/article/:id, #/search
 */

const routes = {};
let notFoundHandler = null;

export function addRoute(pattern, handler) {
  routes[pattern] = handler;
}

export function setNotFoundHandler(handler) {
  notFoundHandler = handler;
}

export function navigateTo(hash) {
  window.location.hash = hash;
}

function matchRoute(hash) {
  // Remove leading #
  const path = hash.replace(/^#/, '') || '/articles';

  // Try exact match first
  if (routes[path]) {
    return { handler: routes[path], params: {} };
  }

  // Try pattern matching (e.g., /article/:id)
  for (const pattern of Object.keys(routes)) {
    const patternParts = pattern.split('/');
    const pathParts = path.split('/');

    if (patternParts.length !== pathParts.length) continue;

    const params = {};
    let match = true;

    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = pathParts[i];
      } else if (patternParts[i] !== pathParts[i]) {
        match = false;
        break;
      }
    }

    if (match) {
      return { handler: routes[pattern], params };
    }
  }

  return null;
}

function getSearchParams() {
  const hash = window.location.hash;
  const queryIndex = hash.indexOf('?');
  if (queryIndex === -1) return {};
  const searchParams = new URLSearchParams(hash.slice(queryIndex + 1));
  const params = {};
  for (const [key, value] of searchParams) {
    params[key] = value;
  }
  return params;
}

export function handleRoute() {
  const hash = window.location.hash || '#/articles';
  const hashPath = hash.split('?')[0]; // Remove query params for matching

  const result = matchRoute(hashPath);

  if (result) {
    const queryParams = getSearchParams();
    result.handler({ ...result.params, ...queryParams });
  } else if (notFoundHandler) {
    notFoundHandler();
  } else {
    // Default: redirect to articles
    navigateTo('#/articles');
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);

  // Handle initial route
  if (!window.location.hash) {
    window.location.hash = '#/articles';
  } else {
    handleRoute();
  }
}
