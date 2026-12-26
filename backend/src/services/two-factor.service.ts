import { auth } from "../lib/auth.js";
import { fromNodeHeaders } from "better-auth/node";
import type { IncomingHttpHeaders } from "http";

export const regenerateBackupCodes = async (
  headers: IncomingHttpHeaders,
  password: string,
) => {
  return auth.api.generateBackupCodes({
    headers: fromNodeHeaders(headers),
    body: { password },
  });
};