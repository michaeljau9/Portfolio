/**
 * Supervisor checklist — UI metrics + audit (desktop 1366×900).
 * Run after build: npm run preview — then npm run qa
 */
import { spawn } from "node:child_process";
import { writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const base = process.argv[2] || "http://localhost:4173/";
import { fileURLToPath } from "node:url";
const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const outDir = `${projectRoot}/.qa-tmp`;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const port = 9442 + Math.floor(Math.random() * 200);
  const userDir = join(tmpdir(), `pf-supervisor-${Date.now()}`);
  const proc = spawn(
    chromePath,
    [
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDir}`,
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      base,
    ],
    { stdio: "ignore" },
  );

  await sleep(2200);
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const page = tabs.find((t) => t.type === "page");
  if (!page?.webSocketDebuggerUrl) throw new Error("No CDP page");

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  await new Promise((res, rej) => {
    ws.addEventListener("open", res);
    ws.addEventListener("error", rej);
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const mid = ++id;
      pending.set(mid, (msg) => {
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg);
      });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  const evalJs = async (expr) => {
    const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    return r.result?.result?.value;
  };

  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1366,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await evalJs(
    `['portfolio-letter-intro-v2','portfolio-letter-intro-v3','portfolio-letter-intro-v4','portfolio-letter-intro-v5','portfolio-letter-intro-v6','portfolio-letter-intro-v7'].forEach(k=>localStorage.removeItem(k)); true`,
  );
  await send("Page.reload", { ignoreCache: true });
  await sleep(1500);

  const introShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-intro-missive.png`, Buffer.from(introShot.result.data, "base64"));

  const intro = await evalJs(`({
    hasIntro: !!document.querySelector('.letter-intro'),
    noBird: !document.querySelector('.letter-intro__bird'),
    waxInteractive: !!document.querySelector('.letter-intro__wax--interactive'),
    missiveShown: (() => {
      const el = document.querySelector('.letter-intro__missive');
      if (!el) return false;
      const s = getComputedStyle(el);
      return s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.5;
    })(),
    envelopeVisible: (() => {
      const el = document.querySelector('.letter-intro__envelope');
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 100 && r.height > 80;
    })(),
    noLetterCopy: !document.querySelector('.letter-intro__title') && !document.querySelector('.letter-intro__subtitle'),
  })`);

  // Break the seal, wait for intro to close
  await evalJs(`document.querySelector('.letter-intro__wax--interactive')?.click(); true`);
  await sleep(2100);
  const introClosed = await evalJs(`!document.querySelector('.letter-intro')`);

  // Contact: single vertical column on a portrait scroll (centered so the whole scroll is framed)
  await evalJs(`(() => { const el = document.querySelector('.contact-scroll-prop'); const r = el.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - (window.innerHeight - r.height) / 2); })(); true`);
  await sleep(900);

  const contact = await evalJs(`(() => {
    const prop = document.querySelector('.contact-scroll-prop')?.getBoundingClientRect();
    const col = document.querySelector('.contact-scroll-column');
    const kids = col ? [...col.children].map((c) => c.getBoundingClientRect()) : [];
    let vertical = kids.length >= 4;
    for (let i = 1; i < kids.length; i++) {
      if (kids[i].top < kids[i - 1].top + 4) vertical = false;
      const c0 = kids[0].left + kids[0].width / 2;
      const ci = kids[i].left + kids[i].width / 2;
      if (Math.abs(ci - c0) > 24) vertical = false;
    }
    const copy = document.querySelector('.contact-scroll-copy')?.getBoundingClientRect();
    const em = document.querySelector('.contact-scroll-copy .contact-title em');
    const emStyle = em ? getComputedStyle(em) : null;
    const wa = document.querySelector('.contact-scroll-copy .btn-primary');
    const waRect = wa?.getBoundingClientRect();
    const scrollColumn = col?.getBoundingClientRect();
    const fitsColumn = scrollColumn && copy ? scrollColumn.bottom <= copy.bottom + 1 && scrollColumn.top >= copy.top - 1 : false;
    return {
      scrollArtH: prop?.height || 0,
      scrollArtW: prop?.width || 0,
      portrait: prop ? prop.height > prop.width : false,
      columnCount: kids.length,
      vertical,
      fitsColumn,
      titleEmBlock: emStyle?.display === 'block',
      waOneLine: waRect ? waRect.height < 56 : false,
      quill: !!document.querySelector('.contact-scroll-quill-feather'),
      scrollScene: !!document.querySelector('.contact-scroll-scene'),
    };
  })()`);

  const contactShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-contact-desktop.png`, Buffer.from(contactShot.result.data, "base64"));

  await evalJs(`window.scrollTo(0, document.body.scrollHeight); true`);
  await sleep(350);
  const contactRolled = await evalJs(`(() => {
    const el = document.querySelector('.contact-scroll-scene');
    if (!el) return null;
    return { cOpen: parseFloat(el.style.getPropertyValue('--c-open') || '0'), top: el.getBoundingClientRect().top };
  })()`);
  await evalJs(`document.getElementById('contact')?.scrollIntoView({behavior:'instant', block:'start'}); true`);
  await sleep(500);
  const contactOpen = await evalJs(`(() => {
    const el = document.querySelector('.contact-scroll-scene');
    if (!el) return null;
    return { cOpen: parseFloat(el.style.getPropertyValue('--c-open') || '0') };
  })()`);
  await evalJs(`window.scrollTo(0, 0); true`);
  await sleep(400);
  const contactReRolled = await evalJs(`(() => {
    const el = document.querySelector('.contact-scroll-scene');
    if (!el) return null;
    return { cOpen: parseFloat(el.style.getPropertyValue('--c-open') || '0') };
  })()`);

  // Certificates progressive unfurl: compare --unfurl before/after scroll
  await evalJs(`document.getElementById('certificates')?.scrollIntoView({behavior:'instant', block:'start'}); true`);
  await sleep(500);
  // scroll far up first: certify rolled
  await evalJs(`window.scrollTo(0, 0); true`);
  await sleep(300);
  const certRolled = await evalJs(`(() => {
    const el = document.querySelector('.viking-scroll');
    if (!el) return null;
    return { unfurl: parseFloat(el.style.getPropertyValue('--unfurl') || '0'), top: el.getBoundingClientRect().top, vh: window.innerHeight };
  })()`);
  // step down gradually to certificates
  await evalJs(`document.getElementById('certificates')?.scrollIntoView({behavior:'instant', block:'center'}); true`);
  await sleep(450);
  const certMid = await evalJs(`(() => {
    const el = document.querySelector('.viking-scroll');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { unfurl: parseFloat(el.style.getPropertyValue('--unfurl') || '0'), top: r.top, parchmentH: document.querySelector('.viking-scroll .scroll-parchment')?.getBoundingClientRect().height || 0 };
  })()`);
  await sleep(150);
  // scroll down further so scroll fully in view
  await evalJs(`document.getElementById('certificates')?.scrollIntoView({behavior:'instant', block:'start'}); true`);
  await sleep(450);
  const certOpen = await evalJs(`(() => {
    const el = document.querySelector('.viking-scroll');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { unfurl: parseFloat(el.style.getPropertyValue('--unfurl') || '0'), top: r.top, parchmentH: document.querySelector('.viking-scroll .scroll-parchment')?.getBoundingClientRect().height || 0 };
  })()`);
  const certShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-certificates-desktop.png`, Buffer.from(certShot.result.data, "base64"));
  // scroll back up and confirm it rolls back
  await evalJs(`window.scrollTo(0, 0); true`);
  await sleep(300);
  const certReRolled = await evalJs(`(() => {
    const el = document.querySelector('.viking-scroll');
    if (!el) return null;
    return { unfurl: parseFloat(el.style.getPropertyValue('--unfurl') || '0') };
  })()`);

  // Projects page: JejakKu
  await evalJs(`document.getElementById('projects')?.scrollIntoView({behavior:'instant', block:'center'}); true`);
  await sleep(700);
  const projects = await evalJs(`(() => {
    const pages = [...document.querySelectorAll('.project-flipbook .book-page')];
    const firstTitle = pages[1]?.querySelector('h3')?.textContent || pages[0]?.querySelector('h3')?.textContent || '';
    const dots = document.querySelectorAll('.codex-dots button').length;
    const imgs = [...document.querySelectorAll('.project-flipbook img')].map(i => i.getAttribute('src'));
    return { firstTitle, dots, pageCount: pages.length, hasJejakku: imgs.some(s => s && s.includes('jejakku')) };
  })()`);

  const galleryClickSetup = await evalJs(`(() => {
    const shots = [...document.querySelectorAll('#projects .book-shot')];
    const shot =
      shots.find((s) => {
        const r = s.getBoundingClientRect();
        return r.width > 48 && r.height > 48;
      }) ||
      shots.find((s) => s.getAttribute('data-project-num') === '01') ||
      shots[0];
    if (!shot) return { ok: false, reason: 'no-shot' };
    const spreadBefore = document.querySelector('#projects .book-stage--novel')?.dataset?.spread ?? '';
    shot.click();
    return { spreadBefore, shotNum: shot.getAttribute('data-project-num') || '' };
  })()`);
  await sleep(400);
  const galleryClick = await evalJs(`(() => {
    const spreadAfter = document.querySelector('#projects .book-stage--novel')?.dataset?.spread ?? '';
    const spreadBefore = ${JSON.stringify(galleryClickSetup?.spreadBefore ?? '')};
    const modal = document.querySelector('.project-modal.open');
    const modalImg = modal?.querySelector('img')?.getAttribute('src') || '';
    return {
      ok: !!modal && modalImg.includes('web-development'),
      modalOpen: !!modal,
      spreadBefore,
      spreadAfter,
      flippedAway: spreadBefore !== spreadAfter,
    };
  })()`);
  if (!galleryClick?.modalOpen && galleryClickSetup && !galleryClickSetup.reason) {
    await sleep(400);
    const galleryRetry = await evalJs(`(() => {
      const modal = document.querySelector('.project-modal.open');
      const modalImg = modal?.querySelector('img')?.getAttribute('src') || '';
      return { ok: !!modal && modalImg.includes('web-development'), modalOpen: !!modal };
    })()`);
    if (galleryRetry?.modalOpen) Object.assign(galleryClick, galleryRetry);
  }
  await evalJs(`document.querySelector('.project-modal .modal-close')?.click(); true`);
  await sleep(400);
  const projectsShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-projects-desktop.png`, Buffer.from(projectsShot.result.data, "base64"));

  await evalJs(`document.getElementById('about')?.scrollIntoView({behavior:'instant', block:'start'}); true`);
  await sleep(600);
  const aboutShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-about-desktop.png`, Buffer.from(aboutShot.result.data, "base64"));

  const about = await evalJs(`({
    split: !!document.querySelector('.about-hall--split'),
    cards: document.querySelectorAll('.about-card-grid .about-card').length === 3,
    eduDates: document.querySelector('.about-education-dates')?.textContent || '',
    workDates:
      [...document.querySelectorAll('.tl-item .tl-date')]
        .map((el) => el.textContent || '')
        .find((t) => /Jun 2026/i.test(t)) || '',
  })`);

  // Layout sweep: horizontal overflow + section bounds at desktop
  const layoutDesktop = await evalJs(`(() => {
    const vw = document.documentElement.clientWidth;
    const scrollW = document.documentElement.scrollWidth;
    const overflowing = [...document.querySelectorAll('main *, footer *')].filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      if (getComputedStyle(el).position === 'fixed') return false;
      if (el.closest('.flying-volume, .float-books, .hall-bg, .ambient')) return false;
      if (el.closest('.letter-intro')) return false;
      return r.right > vw + 2 || r.left < -2;
    }).slice(0, 6).map((el) => el.className || el.tagName);
    const sections = [...document.querySelectorAll('main section')].map((s) => {
      const r = s.getBoundingClientRect();
      return { id: s.id, w: Math.round(r.width), h: Math.round(r.height) };
    });
    return { vw, scrollW, horizontalOverflow: scrollW > vw + 2, overflowing, sections };
  })()`);

  const checklist = [
    { id: "intro-no-bird", ok: intro.hasIntro && intro.noBird },
    { id: "intro-missive-immediate", ok: intro.missiveShown && intro.envelopeVisible },
    { id: "intro-plain-envelope", ok: intro.noLetterCopy },
    { id: "intro-wax-clickable", ok: intro.waxInteractive && introClosed },
    { id: "contact-portrait-scroll", ok: contact.scrollScene && contact.scrollArtH > 300 && contact.portrait },
    { id: "contact-vertical-column", ok: contact.vertical && contact.columnCount >= 4 && contact.fitsColumn },
    { id: "contact-title-wa", ok: contact.titleEmBlock && contact.waOneLine },
    { id: "contact-quill", ok: contact.quill },
    { id: "contact-progressive-open", ok: contactRolled && contactOpen && contactReRolled &&
        contactOpen.cOpen > 0.72 && contactReRolled.cOpen < 0.22 },
    { id: "cert-progressive-unfurl", ok: certRolled && certMid && certOpen && certReRolled &&
        certOpen.unfurl > 0.8 && certReRolled.unfurl < 0.15 && certOpen.parchmentH > certMid.parchmentH - 5 },
    {
      id: "project-order-simple-first",
      ok:
        /Simple Website/i.test(projects.firstTitle) &&
        projects.hasJejakku &&
        projects.dots === 6 &&
        projects.pageCount >= 12,
    },
    {
      id: "project-gallery-no-flip",
      ok: !!galleryClick?.modalOpen && galleryClick.flippedAway === false && galleryClick.ok !== false,
    },
    {
      id: "about-split-layout",
      ok:
        about.split &&
        about.cards &&
        /August 2026/i.test(about.eduDates) &&
        /Jun 2026/i.test(about.workDates),
    },
    { id: "desktop-no-overflow", ok: !layoutDesktop.horizontalOverflow && layoutDesktop.overflowing.length === 0 },
  ];

  // Mobile layout pass (390×844)
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(600);
  await evalJs(`['portfolio-letter-intro-v7'].forEach(k=>localStorage.removeItem(k)); window.scrollTo(0, 0); true`);
  await send("Page.reload", { ignoreCache: true });
  await sleep(1500);
  const mobileIntro = await evalJs(`({
    hasIntro: !!document.querySelector('.letter-intro'),
    envelopeW: document.querySelector('.letter-intro__envelope')?.getBoundingClientRect().width || 0,
    waxVisible: (() => { const w = document.querySelector('.letter-intro__wax'); if (!w) return false; const r = w.getBoundingClientRect(); return r.width > 30 && r.top > 0 && r.bottom < innerHeight; })(),
  })`);
  const mobileIntroShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-intro-mobile.png`, Buffer.from(mobileIntroShot.result.data, "base64"));
  await evalJs(`document.querySelector('.letter-intro__wax--interactive')?.click(); true`);
  await sleep(2100);

  await evalJs(`document.getElementById('contact')?.scrollIntoView({behavior:'instant', block:'start'}); true`);
  await sleep(700);
  const mobileContact = await evalJs(`(() => {
    const col = document.querySelector('.contact-scroll-column')?.getBoundingClientRect();
    const copy = document.querySelector('.contact-scroll-copy')?.getBoundingClientRect();
    const prop = document.querySelector('.contact-scroll-prop');
    const propStyle = prop ? getComputedStyle(prop) : null;
    const svg = document.querySelector('.contact-scroll-svg')?.getBoundingClientRect();
    return {
      colW: col?.width || 0,
      colInsideCopy: col && copy ? col.left >= copy.left - 1 && col.right <= copy.right + 1 : false,
      propVisible: prop ? propStyle.display !== 'none' && svg && svg.height > 180 : false,
      compactScene: !!document.querySelector('.contact-scroll-scene--compact'),
      quill: !!document.querySelector('.contact-scroll-quill-feather'),
      scrollArtH: svg?.height || 0,
    };
  })()`);
  const mobileContactShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-contact-mobile.png`, Buffer.from(mobileContactShot.result.data, "base64"));

  await evalJs(`document.getElementById('certificates')?.scrollIntoView({behavior:'instant', block:'center'}); true`);
  await sleep(700);
  const mobileCertShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-certificates-mobile.png`, Buffer.from(mobileCertShot.result.data, "base64"));

  await evalJs(`document.getElementById('projects')?.scrollIntoView({behavior:'instant', block:'center'}); true`);
  await sleep(800);
  const mobileProjectsShot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outDir}/shot-projects-mobile.png`, Buffer.from(mobileProjectsShot.result.data, "base64"));

  const mobileProjects = await evalJs(`(() => {
    const stage = document.querySelector('#projects .book-stage--novel');
    const flip = document.querySelector('.project-flipbook');
    const layers = document.querySelectorAll('.book-stack-layers__sheet').length;
    const stageW = stage?.getBoundingClientRect().width || 0;
    const flipW = flip?.getBoundingClientRect().width || 0;
    return { layers, spread: stage?.dataset?.spread || '', stageW, flipW, fits: stageW > 0 && flipW <= stageW + 4 };
  })()`);
  await evalJs(`document.querySelector('#projects button[aria-label="Next project"]')?.click(); true`);
  await sleep(700);
  const mobileProjectsAfterFlip = await evalJs(`(() => {
    const spread = document.querySelector('#projects .book-stage--novel')?.dataset?.spread;
    const visible = [...document.querySelectorAll('.project-flipbook .book-page')].filter((el) => {
      const s = getComputedStyle(el);
      return s.display !== 'none' && el.getBoundingClientRect().width > 40;
    }).length;
    return { spread, visiblePages: visible };
  })()`);

  const layoutMobile = await evalJs(`(() => {
    const vw = document.documentElement.clientWidth;
    const scrollW = document.documentElement.scrollWidth;
    const overflowing = [...document.querySelectorAll('main *, footer *')].filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      if (getComputedStyle(el).position === 'fixed') return false;
      if (el.closest('.flying-volume, .float-books, .hall-bg, .ambient')) return false;
      return r.right > vw + 2 || r.left < -2;
    }).slice(0, 6).map((el) => typeof el.className === 'string' ? el.className : el.tagName);
    return { vw, scrollW, horizontalOverflow: scrollW > vw + 2, overflowing };
  })()`);
  const mobileTitle = await evalJs(`(() => {
    const em = document.querySelector('.contact-scroll-copy .contact-title em');
    const r = em?.getBoundingClientRect();
    return { emW: r?.width || 0, emH: r?.height || 0, colW: document.querySelector('.contact-scroll-column')?.getBoundingClientRect().width || 0 };
  })()`);

  const magicDecor = await evalJs(`({
    broom: !!document.querySelector('.magic-decor__broom'),
    wand: !!document.querySelector('.magic-decor__wand'),
    sparkles: !!document.querySelector('.magic-decor__sparkles'),
    bookDecor: document.querySelectorAll('.book-page__decor').length >= 2,
  })`);

  checklist.push(
    { id: "mobile-intro-fits", ok: mobileIntro.hasIntro && mobileIntro.envelopeW <= 390 && mobileIntro.waxVisible },
    { id: "mobile-contact-scroll-art", ok: mobileContact.compactScene && mobileContact.propVisible && mobileContact.scrollArtH > 180 },
    { id: "mobile-contact-quill", ok: mobileContact.quill && mobileContact.colInsideCopy && mobileContact.colW > 200 },
    { id: "mobile-projects-stack", ok: mobileProjects.layers === 3 && mobileProjects.fits },
    { id: "mobile-no-overflow", ok: !layoutMobile.horizontalOverflow && layoutMobile.overflowing.length === 0 },
    { id: "mobile-title-em-wraps", ok: mobileTitle.emW <= mobileTitle.colW + 1 && mobileTitle.emH > 20 },
    { id: "magic-decor-present", ok: magicDecor.broom && magicDecor.wand && magicDecor.sparkles },
    { id: "project-page-decor", ok: magicDecor.bookDecor },
  );

  intro.closed = introClosed;
  const contactProg = { contactRolled, contactOpen, contactReRolled };
  const certs = { certRolled, certMid, certOpen, certReRolled };
  const report = {
    url: base,
    intro,
    contact,
    contactProg,
    certs,
    projects,
    about,
    layoutDesktop,
    mobileIntro,
    mobileContact,
    mobileProjects,
    mobileProjectsAfterFlip,
    layoutMobile,
    mobileTitle,
    magicDecor,
    checklist,
    pass: checklist.every((c) => c.ok),
  };
  console.log(JSON.stringify(report, null, 2));

  ws.close();
  proc.kill();
  await sleep(300);
  try {
    rmSync(userDir, { recursive: true, force: true });
  } catch {}

  process.exit(report.pass ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});