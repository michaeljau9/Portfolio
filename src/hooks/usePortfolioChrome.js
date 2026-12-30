import { useEffect, useState, useCallback } from "react";

const WHATSAPP_PHONE = "6281261372695";
const WHATSAPP_MSG = "Hello Michael, I saw your portfolio.";
export const WHATSAPP_URL =
  "https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(WHATSAPP_MSG);

export function usePortfolioChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isNight, setIsNight] = useState(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.dataset.theme === "night";
  });

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme !== "night";
    if (next) document.documentElement.dataset.theme = "night";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("portfolio-theme", next ? "night" : "day");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next ? "#1a1714" : "#2a2622");
    setIsNight(next);
  }, []);

  useEffect(() => {
    const progress = document.getElementById("progress");
    const navBar = document.getElementById("nav");
    const sections = [...document.querySelectorAll("main section[id]")];
    const navAnchors = [...document.querySelectorAll("#navLinks a")];
    const timeline = document.getElementById("timeline");

    const onScroll = () => {
      const top = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (top / docH) * 100 : 0;
      if (progress) {
        progress.style.width = pct + "%";
        progress.setAttribute("aria-valuenow", String(Math.round(pct)));
      }
      navBar?.classList.toggle("is-scrolled", top > 20);

      let current = "home";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 140) current = sec.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });

      if (timeline) {
        const box = timeline.getBoundingClientRect();
        const lineTop = box.top + 10;
        const rail = box.height - 20;
        const ratio = rail > 0 ? (window.innerHeight * 0.65 - lineTop) / rail : 0;
        timeline.style.setProperty(
          "--tl-progress",
          Math.max(0, Math.min(1, ratio)) * 100 + "%",
        );
      }
    };

    let queued = false;
    const onScrollRaf = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        onScroll();
        queued = false;
      });
    };

    window.addEventListener("scroll", onScrollRaf, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScrollRaf);
  }, []);

  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal")];
    if (!els.length) return undefined;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      els.forEach((el) => {
        el.classList.add("show");
        el.style.setProperty("--reveal", "1");
      });
      return undefined;
    }

    const syncReveal = (el) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const enterY = vh * 0.9;
      const span = Math.max(140, Math.min(rect.height + vh * 0.12, vh * 0.55));
      const raw = (enterY - rect.top) / span;
      const p = Math.max(0, Math.min(1, raw));
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      el.style.setProperty("--reveal", eased.toFixed(3));
      el.classList.toggle("show", eased > 0.06);
      if (eased > 0.35) {
        el.querySelectorAll(".contact-scroll-lane:not(.is-unfurled)").forEach((lane) => {
          lane.classList.add("is-unfurled");
        });
      }
    };

    let queued = false;
    const onScrollRaf = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        els.forEach(syncReveal);
      });
    };

    els.forEach(syncReveal);
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    window.addEventListener("resize", onScrollRaf);
    return () => {
      window.removeEventListener("scroll", onScrollRaf);
      window.removeEventListener("resize", onScrollRaf);
    };
  }, []);

  useEffect(() => {
    const scrolls = [...document.querySelectorAll(".viking-scroll")];
    const contactLanes = [...document.querySelectorAll(".contact-scroll-lane")];
    const contactScenes = [...document.querySelectorAll(".contact-scroll-scene")];
    if (!scrolls.length && !contactLanes.length && !contactScenes.length) return undefined;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      [...scrolls, ...contactLanes].forEach((el) => el.classList.add("is-unfurled"));
      contactScenes.forEach((el) => el.style.setProperty("--c-open", "1"));
      return undefined;
    }

    // Progressive, scroll-linked unfurl for the certificate scrolls:
    // scrolling down pulls the bottom rod and parchment open,
    // scrolling back up rolls the parchment up again.
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight || 800;
      const enterY = vh * 0.94;
      const span = vh * 0.58;
      const scenes = [...document.querySelectorAll(".contact-scroll-scene")];
      for (const el of scrolls) {
        const rect = el.getBoundingClientRect();
        const raw = (enterY - rect.top) / span;
        const p = Math.max(0, Math.min(1, raw));
        // ease with a slight overshoot curve for the parchment
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        el.style.setProperty("--unfurl", eased.toFixed(3));
        el.classList.toggle("is-unfurled", eased > 0.985);
        el.classList.toggle("is-scroll-open", eased > 0.02);
      }
      for (const lane of contactLanes) {
        const rect = lane.getBoundingClientRect();
        const raw = (enterY - rect.top) / span;
        lane.classList.toggle("is-unfurled", raw > 0.35);
      }
      // Contact scroll: opens as it rises into view, rolls back up when scrolling away
      for (const scene of scenes) {
        const rect = scene.getBoundingClientRect();
        // starts when the top reaches 96% of the viewport; fully open once ~66vh of scroll passed
        const spanPx = Math.max(220, Math.min(rect.height, vh) - vh * 0.12);
        const raw = Math.max(0, Math.min(1, (vh * 0.96 - rect.top) / spanPx));
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        scene.style.setProperty("--c-open", eased.toFixed(3));
        scene.classList.toggle("is-unfurled", eased > 0.98);
        scene.classList.toggle("is-scroll-open", eased > 0.02);
      }
    };
    const onScrollRaf = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    window.addEventListener("resize", onScrollRaf);
    return () => {
      window.removeEventListener("scroll", onScrollRaf);
      window.removeEventListener("resize", onScrollRaf);
    };
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return {
    menuOpen,
    setMenuOpen,
    closeMenu,
    isNight,
    toggleTheme,
    year: new Date().getFullYear(),
  };
}