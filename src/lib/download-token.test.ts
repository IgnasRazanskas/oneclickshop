import { createDownloadToken, hashDownloadToken } from "./download-token";

describe("download tokens", () => {
  it("creates a different token every time", () => {
    expect(createDownloadToken().token).not.toBe(createDownloadToken().token);
  });

  it("stores a hash, not the token itself", () => {
    const { token, hash } = createDownloadToken();

    expect(hash).not.toBe(token);
    expect(hash).toBe(hashDownloadToken(token));
  });
});
