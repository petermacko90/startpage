export function isBlockedUrl(url: string): boolean {
  const blockedProtocols = [
    "about:",
    "brave://",
    "chrome://",
    "chrome-extension://",
    "edge://",
    "file://",
    "javascript:",
    "moz-extension://",
    "opera://",
    "view-source:",
    "vivaldi://",
  ];

  if (blockedProtocols.some((p) => url.toLowerCase().startsWith(p))) {
    return true;
  }

  return false;
}
