const PAIRS: Record<string, string> = {
  "/": "/en",
  "/experience": "/en/experience",
};

const EN_TO_KO = Object.fromEntries(Object.entries(PAIRS).map(([ko, en]) => [en, ko]));

export function langPairPath(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/en" || path.startsWith("/en/")) return EN_TO_KO[path] ?? "/";
  return PAIRS[path] ?? "/en";
}
