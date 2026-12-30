import React, { useEffect, useRef, useState, useCallback, Fragment } from "react";
import { PageFlip } from "page-flip";
import { usePortfolioChrome, WHATSAPP_URL } from "./hooks/usePortfolioChrome";
import { disposePageFlip, resetFlipHost } from "./utils/pageFlipLifecycle.js";
import ContactScrollScene from "./components/ContactScrollScene.jsx";
import MagicDecor from "./components/MagicDecor.jsx";
import BookPageDecor from "./components/BookPageDecor.jsx";

const projects = [
  {
    num: "01",
    title: "Simple Website",
    tags: ["HTML", "CSS", "JavaScript"],
    text: "An e-commerce prototype for a phone store, built from scratch. Shoppers can filter by category and drop items into a cart on any screen size.",
    images: [
      {
        src: "images/web-development.webp",
        alt: "E-commerce website prototype for a phone store",
      },
    ],
  },
  {
    num: "02",
    title: "ShoesCare+ UI/UX",
    tags: ["Figma", "Mobile UI"],
    text: "Mobile app UI and UX for a shoe care service. I shaped the onboarding, login, and sign up flows so a first time visitor knows exactly where to tap.",
    images: [
      {
        src: "images/shoescare-ui.webp",
        alt: "ShoesCare+ mobile app UI screens",
      },
    ],
  },
  {
    num: "03",
    title: "RPA Automation Workflow",
    tags: ["UiPath", "RPA", "Excel"],
    text: "A UiPath automation for a task that used to eat whole afternoons. It trims handling time and the slips that happen when the same steps repeat all day.",
    images: [
      {
        src: "images/rpa-workflow.webp",
        alt: "UiPath RPA workflow diagram",
      },
    ],
  },
  {
    num: "04",
    title: "JejakKu: Carbon Footprint Calculator",
    tags: ["React", "Carbon Calculator", "Articles", "Admin dashboard"],
    text: "A web app that reads your daily habits and returns one clear number: your carbon footprint. Four short steps estimate your yearly emissions, show which category costs the most, and offer actions you can take. Behind it sits an article library that explains the numbers in plain words, and an admin dashboard that keeps every quiz result in order.",
    images: [
      {
        src: "images/jejakku-home.webp",
        alt: "JejakKu home page with the carbon footprint calculator and a sample result gauge",
      },
      {
        src: "images/jejakku-articles.webp",
        alt: "JejakKu article library with categories for basic, transport, and food topics",
      },
      {
        src: "images/jejakku-admin.webp",
        alt: "JejakKu admin dashboard with quiz statistics, average emissions per category, and recent results",
      },
    ],
  },
  {
    num: "05",
    title: "Rala Roastery Web Store",
    tags: ["React", "HTML", "CSS", "Admin dashboard"],
    text: "An online store prototype for a coffee roastery. Catalog, cart, and checkout are all here, along with an admin dashboard and order lookup. It also carries two skins: a light theme and a dark theme.",
    images: [
      {
        src: "images/rala-hero.webp",
        alt: "Rala Roastery storefront home page in light theme",
      },
      {
        src: "images/rala-catalog.webp",
        alt: "Product catalog with category filters and search",
      },
      {
        src: "images/rala-dark-theme.webp",
        alt: "Login screen with dark theme and language toggle",
      },
    ],
  },
  {
    num: "06",
    title: "Rala App",
    tags: ["Figma", "Machine Learning", "Mobile UI"],
    text: "A mobile ordering prototype for Rala Roastery. The Figma screens cover the catalog, checkout, and the back office, while machine learning helps forecast sales and suggest drinks each guest might love.",
    images: [
      {
        src: "images/rala-app-poster.webp",
        alt: "Rala App poster for the mobile ordering prototype by Rala Roastery",
      },
    ],
  },
];

const certificates = [
  {
    date: "17 June 2026",
    title: "Mendix Rapid Certification",
    issuer: "Mendix",
    src: "images/mendix-rapid-certification.webp",
    alt: "Mendix Rapid Certification, Mendix, 17 June 2026",
  },
  {
    date: "18 Nov 2026",
    title: "Azure AI Basic Fundamentals",
    issuer: "Microsoft · Instructor-Led Learning",
    src: "images/azure-ai-fundamentals-certificate.webp",
    alt: "Azure AI Basic Fundamentals, Microsoft Instructor-Led Learning, 18 Nov 2026",
  },
];

function ArrowIcon({ dir }) {
  return dir > 0 ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

function BookVisualPage({ project, onOpenGallery }) {
  const multi = project.images.length > 1;
  const img = project.images[0];
  return (
    <div className="book-page book-page--visual" data-sheet="visual">
      <BookPageDecor variant="visual" />
      <div className="book-page__img book-page__img--framed">
        <button
          type="button"
          className="book-shot"
          data-project-num={project.num}
          onPointerDown={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onOpenGallery(project, 0);
          }}
          aria-label={
            multi
              ? `Open ${project.title} gallery, ${project.images.length} screens`
              : `View ${project.title} screenshot full size`
          }
        >
          <span className="book-page__mat">
            <img src={img.src} alt={img.alt} loading="lazy" />
          </span>
          <span className="book-shot__hint">
            {multi ? `View all ${project.images.length} screens` : "Tap to enlarge"}
          </span>
        </button>
      </div>
    </div>
  );
}

function BookCopyPage({ project }) {
  return (
    <div className="book-page book-page--copy" data-sheet="copy">
      <BookPageDecor variant="copy" />
      <div className="book-page__body">
        <span className="num">{project.num}</span>
        <h3>{project.title}</h3>
        <ul className="tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p>{project.text}</p>
      </div>
    </div>
  );
}

function FloatingTome({ x, y, d, r, w, h, hue, variant }) {
  return (
    <span
      className={`flying-volume${variant ? ` flying-volume--${variant}` : ""}`}
      style={{
        "--x": x,
        "--y": y,
        "--d": d,
        "--r": r,
        "--w": w,
        "--h": h,
        "--hue": hue ?? 24,
      }}
      aria-hidden="true"
    >
      <span className="flying-volume__pages" />
      <span className="flying-volume__spine" />
      <span className="flying-volume__cover" />
    </span>
  );
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

export default function App() {
  const bookRef = useRef(null);
  const flipHostRef = useRef(null);
  const [flipPage, setFlipPage] = useState(0);
  const projectIndex = Math.floor(flipPage / 2);
  const [certOpen, setCertOpen] = useState(null);
  const [gallery, setGallery] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const { menuOpen, setMenuOpen, closeMenu, isNight, toggleTheme, year } = usePortfolioChrome();
  const compactContact = useMediaQuery("(max-width: 760px)");

  useEffect(() => {
    const host = flipHostRef.current;
    if (!host) return;

    let flip = null;
    let cancelled = false;
    let resizeTimer = 0;

    let lastNarrow = window.matchMedia("(max-width: 768px)").matches;

    const mountFlip = () => {
      resetFlipHost(host);
      const narrow = window.matchMedia("(max-width: 768px)").matches;
      lastNarrow = narrow;
      const stageW = host.parentElement?.clientWidth || document.documentElement.clientWidth;
      const pageW = narrow
        ? Math.min(280, Math.max(236, Math.floor((Math.min(stageW, document.documentElement.clientWidth) - 40) / 2)))
        : 480;
      const pageH = narrow ? Math.round(pageW * (5 / 3)) : 520;
      flip = new PageFlip(host, {
        width: pageW,
        height: pageH,
        size: narrow ? "fixed" : "stretch",
        minWidth: narrow ? 236 : 280,
        maxWidth: narrow ? pageW : 520,
        minHeight: narrow ? 390 : 420,
        maxHeight: narrow ? Math.round(pageW * (5 / 3)) : 560,
        showCover: false,
        usePortrait: narrow,
        mobileScrollSupport: true,
        drawShadow: true,
        flippingTime: 1100,
        maxShadowOpacity: 0.55,
        showPageCorners: true,
        disableFlipByClick: true,
        clickEventForward: true,
      });

      const pages = host.querySelectorAll(".book-page");
      if (pages.length) flip.loadFromHTML(pages);
      flip.on("flip", (e) => setFlipPage(e.data));
      bookRef.current = flip;
    };

    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      mountFlip();
    });

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const narrowNow = window.matchMedia("(max-width: 768px)").matches;
        if (narrowNow !== lastNarrow) {
          disposePageFlip(flip, host);
          flip = null;
          bookRef.current = null;
          mountFlip();
          return;
        }
        flip?.update();
      }, 150);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      disposePageFlip(flip, host);
      bookRef.current = null;
      flip = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setCertOpen(null);
      setGallery(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const flipBook = useCallback((dir) => {
    const api = bookRef.current;
    if (!api) return;
    if (dir > 0) api.flipNext();
    else api.flipPrev();
  }, []);

  const goToProject = useCallback((i) => {
    bookRef.current?.flip(i * 2);
  }, []);

  const openGallery = useCallback((project, start = 0) => {
    setGallery({
      title: project.title,
      images: project.images,
    });
    setGalleryIndex(start);
  }, []);

  useEffect(() => {
    const host = flipHostRef.current;
    if (!host) return;

    const projectFromShot = (btn) => {
      const num = btn.getAttribute("data-project-num");
      if (num) return projects.find((p) => p.num === num);
      const page = btn.closest(".book-page");
      if (!page) return null;
      const pages = [...host.querySelectorAll(".book-page")];
      const pageIndex = pages.indexOf(page);
      if (pageIndex < 0) return null;
      return projects[Math.floor(pageIndex / 2)];
    };

    const onGalleryPointer = (e) => {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest(".book-shot");
      if (!btn || !host.contains(btn)) return;
      e.preventDefault();
      e.stopPropagation();
      const project = projectFromShot(btn);
      if (project) openGallery(project, 0);
    };

    host.addEventListener("click", onGalleryPointer, true);
    host.addEventListener("keydown", onGalleryPointer, true);
    return () => {
      host.removeEventListener("click", onGalleryPointer, true);
      host.removeEventListener("keydown", onGalleryPointer, true);
    };
  }, [openGallery]);

  const stepGallery = useCallback(
    (dir) => {
      if (!gallery) return;
      const n = gallery.images.length;
      setGalleryIndex((i) => (i + dir + n) % n);
    },
    [gallery],
  );

  return (
    <>
      <div className="hall-bg library-bg" aria-hidden="true">
        <div className="float-books" role="presentation">
          <FloatingTome x="4%" y="10%" d="0s" r="-14deg" w={38} h={52} hue={18} />
          <FloatingTome x="88%" y="12%" d="-2.5s" r="11deg" w={34} h={48} hue={32} variant="slim" />
          <FloatingTome x="8%" y="62%" d="-5s" r="8deg" w={36} h={50} hue={12} variant="thick" />
          <FloatingTome x="92%" y="54%" d="-1s" r="-9deg" w={32} h={46} hue={28} />
          <FloatingTome x="42%" y="4%" d="-7s" r="6deg" w={30} h={44} hue={22} variant="wide" />
          <FloatingTome x="70%" y="76%" d="-3.5s" r="-12deg" w={40} h={54} hue={8} variant="ribbon" />
          <FloatingTome x="22%" y="38%" d="-4s" r="-6deg" w={28} h={58} hue={16} variant="tall" />
          <FloatingTome x="78%" y="34%" d="-6.5s" r="9deg" w={42} h={40} hue={26} variant="wide" />
          <FloatingTome x="52%" y="88%" d="-2s" r="4deg" w={26} h={38} hue={20} variant="slim" />
          <FloatingTome x="14%" y="22%" d="-8s" r="12deg" w={36} h={48} hue={10} variant="thick" />
        </div>
      </div>
      <div className="ambient" aria-hidden="true" />
      <MagicDecor />
      <div
        className="progress"
        id="progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header className="nav" id="nav">
        <a href="#home" className="logo">
          Michael <span>Jau</span>
        </a>
        <nav id="navLinks" className={menuOpen ? "open" : ""} aria-label="Main">
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#certificates" onClick={closeMenu}>
            Certificates
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
            aria-pressed={isNight}
            onClick={toggleTheme}
          >
            <svg className="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg className="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z" />
            </svg>
          </button>
          <button
            className="menu-btn"
            id="menuBtn"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((o) => !o)}
          >
            &#9776;
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-copy">
            <span className="eyebrow hero-in" style={{ "--d": 0 }}>
              BINUS University · Information Systems
            </span>
            <h1 className="hero-title hero-in" style={{ "--d": 1 }}>
              Michael
              <br />
              <span className="mark">Jau</span>
            </h1>
            <p className="hero-role hero-in" style={{ "--d": 2 }}>
              A frontend artisan who brews interfaces like a barista brews coffee.
            </p>
            <p className="lead hero-in" style={{ "--d": 3 }}>
              Information Systems undergraduate at Bina Nusantara University. I turn tangled problems into pages people can use without asking for help. My road here crossed event stages, livestreams, a coffee counter, and a fair bit of code.
            </p>
            <div className="btn-row hero-in" style={{ "--d": 4 }}>
              <a href="#projects" className="btn btn-primary">
                Open the codex
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Send a scroll
              </a>
            </div>
            <ul className="hero-social hero-in" style={{ "--d": 5 }}>
              <li>
                <a href="mailto:hfbusiness54@gmail.com">Email</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/michaeljau" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/michaeljau_" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="hero-visual hero-in" style={{ "--d": 2 }}>
            <div className="photo-stack">
              <div className="photo-back" aria-hidden="true" />
              <figure className="profile-frame">
                <img
                  className="profile-photo"
                  src="images/profile.webp"
                  alt="Portrait of Michael Jau"
                  width={420}
                  height={520}
                  decoding="async"
                  fetchPriority="high"
                />
              </figure>
            </div>
            <p className="photo-caption">Cast from Indonesia</p>
          </div>
        </section>

        <section id="about" className="section container about-hall about-hall--split">
          <div className="about-rail reveal">
            <header className="about-rail__head">
              <span className="eyebrow">About</span>
              <h2>Practical magic, by default</h2>
            </header>
            <p className="about-rail__sub">Bina Nusantara University</p>
            <p className="about-rail__sub">Information Systems, still learning</p>
          </div>
          <div className="about-main">
            <div className="about-copy">
              <p className="statement reveal">
                I&apos;m an Information Systems undergraduate, a student of both spells and systems. What I love most is the moment a tangled mess turns into a page someone can click through without asking a single question.
              </p>
              <p className="reveal" style={{ "--i": 1 }}>
                My path has crossed taverns and towers. I have run livestreams with OBS Studio, crafted banners that actually pulled in a crowd, kept tournament schedules steady, and poured coffee for guests who never hid their opinions. Every step taught me to build for real people, not for a pretty picture.
              </p>
            </div>
            <div className="about-card-grid reveal" style={{ "--i": 2 }}>
              <article className="about-card about-card--wide">
                <span className="about-card__label">Education</span>
                <p className="about-education-role">Educator and part-time lecturer at BINUS University</p>
                <p className="about-education-school">Bachelor of Information Systems, still on the journey</p>
                <p className="about-education-dates">August 2026 to present · still turning pages</p>
              </article>
              <article className="about-card">
                <span className="about-card__label">Tools in my satchel</span>
                <p>HTML, CSS, JavaScript, React, Mendix, UiPath, Figma</p>
              </article>
              <article className="about-card">
                <span className="about-card__label">Other spells</span>
                <p>Live streaming, video editing, event operations, customer service</p>
              </article>
            </div>
          </div>
        </section>

        <section id="experience" className="section container">
          <div className="split">
            <header className="split-head">
              <span className="eyebrow">Experience</span>
              <h2>The road so far</h2>
              <p className="split-note">Guilds, tournaments, and a coffee counter or two.</p>
            </header>
            <div className="split-body">
              <ol className="timeline" id="timeline">
                <li className="tl-item reveal" style={{ "--i": 0 }}>
                  <div className="tl-card">
                    <div className="tl-top">
                      <span className="tl-date">Oct 2025</span>
                      <span className="tl-kind">Organization</span>
                    </div>
                    <h3>Head of Event Division</h3>
                    <p className="tl-org">Binusian Gaming Tournament</p>
                    <ul className="tl-list">
                      <li>Kept the tournament calendar and match systems running clean, so every duel started on time.</li>
                      <li>Built the match structure so every team knew exactly where to stand and when to play.</li>
                    </ul>
                  </div>
                </li>
                <li className="tl-item reveal" style={{ "--i": 1 }}>
                  <div className="tl-card">
                    <div className="tl-top">
                      <span className="tl-date">Feb 2025</span>
                      <span className="tl-kind">Organization</span>
                    </div>
                    <h3>Event Organizer</h3>
                    <p className="tl-org">HOK Campus Attack</p>
                    <ul className="tl-list">
                      <li>Made the promotional scrolls and posters that grew the crowd by 60%.</li>
                      <li>Ran the live broadcasts with OBS Studio while the crowd watched from afar.</li>
                    </ul>
                  </div>
                </li>
                <li className="tl-item reveal" style={{ "--i": 2 }}>
                  <div className="tl-card">
                    <div className="tl-top">
                      <span className="tl-date">Jun 2026 to Dec 2026</span>
                      <span className="tl-kind tl-kind--work">Work</span>
                    </div>
                    <h3>Barista</h3>
                    <p className="tl-org">Rala Coffee Roastery</p>
                    <ul className="tl-list">
                      <li>Hit the roastery target two months in a row without letting the coffee go cold.</li>
                      <li>Brought ideas to the table that helped the roastery grow and run smoother.</li>
                      <li>Built a website prototype for the roastery, my first real spell in code.</li>
                    </ul>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="head">
            <div className="head-title">
              <span className="eyebrow">Work</span>
              <h2>Projects from the codex</h2>
            </div>
            <div className="arrows">
              <button className="arrow" type="button" onClick={() => flipBook(-1)} aria-label="Previous project">
                <ArrowIcon dir={-1} />
              </button>
              <button className="arrow" type="button" onClick={() => flipBook(1)} aria-label="Next project">
                <ArrowIcon dir={1} />
              </button>
            </div>
          </div>

          <div className="book-stage book-stage--novel" data-spread={projectIndex}>
            <div className="book-stage__edge book-stage__edge--left" aria-hidden="true" />
            <div className="book-stage__edge book-stage__edge--right" aria-hidden="true" />
            <div className="book-stack-layers" aria-hidden="true">
              <span className="book-stack-layers__sheet book-stack-layers__sheet--1" />
              <span className="book-stack-layers__sheet book-stack-layers__sheet--2" />
              <span className="book-stack-layers__sheet book-stack-layers__sheet--3" />
            </div>
            <div className="project-flipbook" ref={flipHostRef}>
              {projects.map((p) => (
                <Fragment key={p.num}>
                  <BookVisualPage project={p} onOpenGallery={openGallery} />
                  <BookCopyPage project={p} />
                </Fragment>
              ))}
            </div>
          </div>

          <div className="dots codex-dots" aria-label="Project pages">
            {projects.map((p, i) => (
              <button
                key={p.num}
                type="button"
                className={i === projectIndex ? "on" : ""}
                aria-label={`Project ${i + 1}`}
                aria-current={i === projectIndex ? "true" : undefined}
                onClick={() => goToProject(i)}
              />
            ))}
          </div>
        </section>

        <section id="skills" className="section section-muted">
          <div className="container">
            <div className="split">
              <header className="split-head">
                <span className="eyebrow">Skills</span>
                <h2>Spells in the satchel</h2>
                <p className="split-note">Tools do not cast the spell on their own. Here is what sits on my bench, code and business alike.</p>
              </header>
              <div className="split-body">
                <div className="skills-grid">
                  <article className="skill-group reveal" style={{ "--i": 0 }}>
                    <h3>
                      <span className="dot dot--pine" aria-hidden="true" />
                      Codecraft
                    </h3>
                    <ul className="chip-list">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                      <li>React</li>
                    </ul>
                  </article>
                  <article className="skill-group reveal" style={{ "--i": 1 }}>
                    <h3>
                      <span className="dot dot--amber" aria-hidden="true" />
                      Artisan tools
                    </h3>
                    <ul className="chip-list">
                      <li>Figma</li>
                      <li>Excel</li>
                      <li>Google Sheets</li>
                      <li>CapCut</li>
                      <li>Adobe Premiere</li>
                      <li>OBS Studio</li>
                    </ul>
                  </article>
                  <article className="skill-group reveal" style={{ "--i": 2 }}>
                    <h3>
                      <span className="dot dot--clay" aria-hidden="true" />
                      Way of working
                    </h3>
                    <ul className="chip-list">
                      <li>Teamwork</li>
                      <li>Problem-solving</li>
                      <li>Adaptability</li>
                      <li>Customer service</li>
                      <li>English proficiency</li>
                    </ul>
                  </article>
                  <article className="skill-group reveal" style={{ "--i": 3 }}>
                    <h3>
                      <span className="dot dot--amber" aria-hidden="true" />
                      Business craft
                    </h3>
                    <ul className="chip-list">
                      <li>Business development</li>
                      <li>Business strategy</li>
                      <li>Market research</li>
                      <li>Customer insight</li>
                      <li>Sales and pitching</li>
                      <li>Business model thinking</li>
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="certificates" className="section container">
          <div className="head head-arrows-hidden">
            <div className="head-title">
              <span className="eyebrow">Credentials</span>
              <h2>Scrolls and seals</h2>
            </div>
          </div>
          <div className="scroll-hoard">
            {certificates.map((c) => (
              <article className="viking-scroll" key={c.title}>
                <span className="scroll-rod" aria-hidden="true" />
                <div className="scroll-parchment">
                  <button
                    className="scroll-cert"
                    type="button"
                    onClick={() => setCertOpen(c)}
                    aria-label={`Open ${c.title} certificate`}
                  >
                    <img src={c.src} alt={c.alt} loading="lazy" />
                  </button>
                  <div className="scroll-meta">
                    <span className="cert-year">{c.date}</span>
                    <h3>{c.title}</h3>
                    <p>{c.issuer}</p>
                  </div>
                </div>
                <span className="scroll-rod scroll-rod--bottom" aria-hidden="true" />
              </article>
            ))}
          </div>
          <p className="scroll-hint">Tap a scroll to unfurl it full size.</p>
        </section>

        <section id="contact" className="section contact-hall">
          <div className="container">
            <ContactScrollScene compact={compactContact}>
              <div className="contact-scroll-column">
                <header className="contact-scroll-head">
                  <span className="eyebrow contact-scroll-eyebrow">Contact</span>
                  <h2 className="contact-title">
                    Let&apos;s build a little magic <em>that actually works.</em>
                  </h2>
                </header>
                <p className="contact-lead">
                  Have a project, a quest, or a question? Send a scroll on WhatsApp. I usually answer before the day&apos;s candle burns out.
                </p>
                <div className="contact-actions">
                  <a
                    className="btn btn-primary js-whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={WHATSAPP_URL}
                  >
                    Send a scroll on WhatsApp
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                </div>
                <a className="btn btn-ghost contact-scroll-email" href="mailto:hfbusiness54@gmail.com">
                  hfbusiness54@gmail.com
                </a>
                <ul className="contact-links contact-scroll-links" aria-label="Phone, social, and site">
                  <li>
                    <a href="tel:+6281261372695">+62 812-6137-2695</a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/michaeljau" target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/michaeljau_" target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://michael-jau-portfolio.netlify.app" target="_blank" rel="noopener noreferrer">
                      Portfolio
                    </a>
                  </li>
                </ul>
              </div>
            </ContactScrollScene>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="footer-sigil">
              Michael <em>Jau</em>
            </a>
            <p>Information Systems at Bina Nusantara University</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#certificates">Certificates</a>
          </nav>
          <a href="#home" className="back-top">
            Back to top
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
        <div className="container footer-base">
          <p>&copy; {year} Michael Jau, keeper of this codex</p>
        </div>
      </footer>

      {certOpen && (
        <div className="modal open" role="dialog" aria-modal="true" onClick={() => setCertOpen(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setCertOpen(null)} aria-label="Close">
              ×
            </button>
            <img src={certOpen.src} alt={certOpen.alt} />
            <p className="modal-title">{certOpen.title}</p>
          </div>
        </div>
      )}

      {gallery && (
        <div className="modal open project-modal" role="dialog" aria-modal="true" onClick={() => setGallery(null)}>
          <div className="modal-box modal-box--wide" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setGallery(null)} aria-label="Close">
              ×
            </button>
            {gallery.images.length > 1 && (
              <>
                <button type="button" className="modal-nav modal-nav--prev" onClick={() => stepGallery(-1)} aria-label="Previous image">
                  ‹
                </button>
                <button type="button" className="modal-nav modal-nav--next" onClick={() => stepGallery(1)} aria-label="Next image">
                  ›
                </button>
                <p className="modal-counter">
                  {galleryIndex + 1} / {gallery.images.length}
                </p>
              </>
            )}
            <img src={gallery.images[galleryIndex].src} alt={gallery.images[galleryIndex].alt} />
            <p className="modal-title">{gallery.title}</p>
          </div>
        </div>
      )}
    </>
  );
}