/** The element the URL's #section names, or null when there is none on the page. */
export function hashTarget(): HTMLElement | null {
  return location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
}

/**
 * Where the URL's #section starts on the page, less its scroll margin, or null without one. The
 * page transition scrolls here once the new page is in, so a link to a #section lands on it.
 */
export function hashTargetTop(): number | null {
  const target = hashTarget();
  if (!target) return null;
  return target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
}
