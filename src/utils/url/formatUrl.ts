import { LOCALHOST } from "../../constants";
import { isBlockedUrl } from "./isBlockedUrl";

export function formatUrl(url: string): string {
  const https = "https://";
  const http = "http://";

  if (url.startsWith(https) || url.startsWith(http) || isBlockedUrl(url)) {
    return url;
  }

  if (url.startsWith(`${LOCALHOST}:`)) return `${http}${url}`;
  return `${https}${url}`;
}
