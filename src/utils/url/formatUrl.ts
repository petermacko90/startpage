import { LOCALHOST } from "../../constants";
import { isBlockedUrl } from "./isBlockedUrl";

const http = "http://";
const https = "https://";
const allowedSchemes = [http, https, "mailto:", "tel:", "ftp://"];
const localhostIp = "127.0.0.1";

export function formatUrl(url: string): string {
  const lowerCaseUrl = url.toLowerCase();

  if (
    isBlockedUrl(url) ||
    allowedSchemes.some((scheme) => lowerCaseUrl.startsWith(scheme))
  ) {
    return url;
  }

  if (
    lowerCaseUrl === LOCALHOST ||
    lowerCaseUrl.startsWith(`${LOCALHOST}:`) ||
    lowerCaseUrl.startsWith(`${LOCALHOST}/`) ||
    lowerCaseUrl === localhostIp ||
    lowerCaseUrl.startsWith(`${localhostIp}:`) ||
    lowerCaseUrl.startsWith(`${localhostIp}/`)
  ) {
    return `${http}${url}`;
  }

  return `${https}${url}`;
}
