const headerLogo = document.querySelector(".catalog-logo");
const scrollTopMarker = "momentus-refresh-at-top";

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

try {
  if (sessionStorage.getItem(scrollTopMarker) === "true") {
    sessionStorage.removeItem(scrollTopMarker);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }
} catch {
  window.scrollTo(0, 0);
}

headerLogo?.addEventListener("click", (event) => {
  const destination = new URL(headerLogo.href, window.location.href);
  const opensCurrentPage =
    destination.origin === window.location.origin &&
    destination.pathname === window.location.pathname;

  if (!opensCurrentPage) {
    return;
  }

  event.preventDefault();
  try {
    sessionStorage.setItem(scrollTopMarker, "true");
  } catch {
    // O recarregamento continua funcionando mesmo sem sessionStorage.
  }
  window.scrollTo(0, 0);
  window.location.reload();
});
