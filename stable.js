async function showStableVersion() {
  const response = await fetch("/updates/channels/current/stable.json", {
    cache: "no-cache",
    credentials: "omit",
  });
  if (!response.ok) return;
  const catalog = await response.json();
  const release = catalog.releases?.[0];
  if (
    catalog.channel !== "stable" ||
    release?.channel !== "stable" ||
    !(Date.parse(catalog.expiresAt) > Date.now()) ||
    !/^\d+\.\d+\.\d+$/.test(release.version)
  ) return;

  for (const label of document.querySelectorAll("[data-stable]")) {
    label.append(" " + release.version);
  }
}

showStableVersion().catch(() => {
  // Keep the static labels and release links when the catalog is unavailable.
});
