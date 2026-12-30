/** Tear down PageFlip without removing the React-owned host (avoid flip.destroy()). */
export function disposePageFlip(flip, host) {
  if (!flip) return;
  try {
    flip.clear();
    flip.getUI().destroy();
  } catch {
    /* ignore */
  }
  resetFlipHost(host);
}

export function resetFlipHost(host) {
  if (!host) return;
  host.classList.remove("stf__parent");
  host.style.minWidth = "";
  host.style.minHeight = "";
  host.style.width = "";
  host.style.maxWidth = "";
  host.style.display = "";
  host.querySelectorAll(".stf__wrapper").forEach((el) => el.remove());
}