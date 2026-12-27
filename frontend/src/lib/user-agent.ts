export type ParsedUA = {
  device: "mobile" | "desktop";
  browser: string;
  os: string;
};

export function parseUserAgent(ua?: string | null): ParsedUA {
  if (!ua) {
    return { device: "desktop", browser: "Perangkat tidak dikenal", os: "-" };
  }

  const lower = ua.toLowerCase();

  const device: ParsedUA["device"] =
    lower.includes("mobile") || lower.includes("android") || lower.includes("iphone")
      ? "mobile"
      : "desktop";

  let browser = "Browser tidak dikenal";
  if (lower.includes("chrome") && !lower.includes("edg")) browser = "Chrome";
  else if (lower.includes("edg")) browser = "Edge";
  else if (lower.includes("firefox")) browser = "Firefox";
  else if (lower.includes("safari") && !lower.includes("chrome")) browser = "Safari";

  let os = "OS tidak dikenal";
  if (lower.includes("windows")) os = "Windows";
  else if (lower.includes("mac os")) os = "macOS";
  else if (lower.includes("linux")) os = "Linux";
  else if (lower.includes("android")) os = "Android";
  else if (lower.includes("iphone") || lower.includes("ipad")) os = "iOS";

  return { device, browser, os };
}