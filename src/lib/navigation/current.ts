export function navigationCurrent(
  pathname: string,
  href: string,
): "page" | "true" | undefined {
  if (href.includes("#")) return undefined;

  const path = trimSlash(pathname);
  const target = trimSlash(href);
  if (path === target) return "page";
  if (target !== "/" && path.startsWith(`${target}/`)) return "true";
  return undefined;
}

function trimSlash(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}
