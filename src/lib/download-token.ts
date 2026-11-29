import { createHash, randomBytes } from "node:crypto";

export const DOWNLOAD_LIMIT = 5;
export const DOWNLOAD_LINK_DAYS = 7;

export function hashDownloadToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function createDownloadToken() {
  const token = randomBytes(32).toString("base64url");
  return { token, hash: hashDownloadToken(token) };
}
