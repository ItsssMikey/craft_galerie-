/* =====================
   ANNUAL PROGRAMME DATA
===================== */
const PROGRAMME_2027 = [
  {
    title: { en: "“Silent Language”", no: "«Silent Language»" },
    artists: [
      { name: "Patrick Huse", medium: { en: "Paintings", no: "Malerier" } }
    ],
    dates: {
      en: "14 January – 20 March",
      no: "14. januar – 20. mars"
    },
    opening: {
      time: {
        en: "Opening Thursday 14 January, 18:00 – 21:00",
        no: "Utstillingsåpning torsdag 14. januar, kl. 18:00 – 21:00"
      },
      text: {
        en: "The exhibition will be opened by author and critic Lars Elton, followed by an artist talk with Patrick Huse.",
        no: "Utstillingen åpnes av forfatter og kritiker Lars Elton, i påfølgende kunstnersamtale med Patrick Huse."
      }
    },
    visitHours: true,
    works: [
      { src: "./media/silent-language-1-landscape-flow.jpg", width: 1210, height: 1080, title: "Landscape Flow", size: "160 × 180 cm" },
      { src: "./media/silent-language-2-ideal-destination.jpg", width: 1027, height: 1080, title: "Ideal Destination", size: "180 × 180 cm" },
      { src: "./media/silent-language-3-darkscape-night-grows.jpg", width: 666, height: 1080, title: "DarkScape; Night grows", size: "210 × 150 cm" },
      { src: "./media/silent-language-4-lichen-series.jpg", width: 1400, height: 829, title: "Lichen series", size: "150 × 240 cm" }
    ]
  }
];

const PROGRAMME_2026 = [
  {
    title: "MEZZOTINT; refleksjoner",
    artists: [{ name: "Erling Valtyrson" }],
    dates: {
      en: "30 May – 5 July",
      no: "30. mai – 5. juli"
    },
    feature: {
      image: { src: "./media/valtyrson-kjellerbilde.jpg", width: 1608, height: 1421, title: "Kjellerbilde", size: "21,5 × 24,5 cm" },
      text: {
        en: "The opening exhibition at CRAFT presented Erling Valtyrson's intricate mezzotints — a printmaking technique known for its deep tonal range and meticulous, hand-burnished surfaces. The works invite quiet, sustained looking; still lifes and interiors composed from objects that hover between the everyday and the symbolic.",
        no: "Åpningsutstillingen på CRAFT presenterte Erling Valtyrsons forfinede mezzotinter — en grafisk teknikk kjent for sitt dype tonale register og sine omhyggelig håndarbeidede flater. Verkene innbyr til langsom og vedvarende betraktning; stilleben og interiører satt sammen av gjenstander som beveger seg mellom det dagligdagse og det symbolske."
      }
    }
  },
  {
    title: "Tilhørighet",
    artists: [
      { name: "Gry Sveen", medium: { en: "Charcoal / Soft pastel", no: "Kull / Tørrpastell" } },
      { name: "Øyvind Sund", medium: { en: "Woodcut", no: "Tresnitt" } }
    ],
    dates: {
      en: "29 July – 16 August",
      no: "29. juli – 16. august"
    }
  },
  {
    title: "Residence 2026",
    subtitle: {
      en: "Annual group exhibition with artists in residence at SAR",
      no: "Årlig gruppeutstilling med kunstnere i opphold hos SAR"
    },
    artistsList: [
      "Anne Siv Falkenberg Pedersen (NO)",
      "Erik Wøllo (NO)",
      "Elisabeth Østensvik (NO)",
      "Sveinung Nygaard (NO)",
      "Ann Kristin Aas (NO)",
      "Lilla von Puttkamer (DE)",
      "Albrecht Fersch (DE)",
      "Jannecke Lønne Christensen (NO)",
      "Morten Løberg (NO)"
    ],
    dates: {
      en: "26 September – 18 October",
      no: "26. september – 18. oktober"
    }
  }
];

const PROGRAMMES = {
  2027: PROGRAMME_2027,
  2026: PROGRAMME_2026
};

/* =====================
   I18N TRANSLATIONS
===================== */
const TRANSLATIONS = {
  en: {
    "nav.home": "Home",
    "nav.program": "Program",
    "nav.visuals": "Visuals",
    "nav.about": "About",
    "nav.team": "Team",
    "nav.visit": "Visit",
    "nav.contact": "Contact",

    "hero.title": "<span class=\"hero-name\">CRAFT</span><span class=\"hero-semicolon\">;</span> Gallery for Contemporary Art",
    "hero.subtitle": "Established 2026",

    "programme.label": "Annual Programme",
    "programme.countOne": "exhibition",
    "programme.countMany": "exhibitions",

    "visit.hoursTitle": "General opening hours",
    "visit.hours": "Every Saturday 12:00 – 17:00",
    "visit.period": "16 January – 20 March 2027",
    "visit.note": "Otherwise <a href=\"#contact\">by appointment</a>",
    "visit.map": "Show on map",
    "visit.hoursLink": "See general opening hours",

    "footer.contact": "Contact",
    "footer.email": "E-mail",
    "footer.tel": "Tel",
    "footer.address": "Visiting address",
    "footer.city": "2640 Vinstra, Norway",
    "footer.staff": "Staff",
    "footer.role.intendant": "Owner and Intendant",
    "footer.role.admin": "Administrative partner",
    "footer.role.coop": "Gallery cooperative & technical assistance",
    "footer.partners": "Partners",
    "footer.partner.municipality": "Nord-Fron Municipality",
    "footer.partner.county": "Innlandet County Municipality",

    /* Subpages */
    "page.program.title": "Program",
    "page.program.intro": "Three to five exhibitions per year, accompanied by lectures, performances, screenings, book presentations and artist conversations.",

    "page.about.title": "About",
    "page.about.body": "<p>CRAFT; Gallery for Contemporary Art was established in spring 2026 in the small inland town of Vinstra, Norway, located 100 km north of Lillehammer. It is the first professionally run, full-time gallery in the municipality.</p><p>After 55 years as a working visual artist, Patrick Huse founded PHT; Studio Gallery from 2021 to 2025, in connection with the Patrick Huse Studio and Skåbu Artist Residence. PHT; Studio Gallery developed further and was rebuilt in 2026 to become CRAFT; Gallery for Contemporary Art.</p><p>The gallery was established as part of, and in collaboration with, SAR; Skåbu Artist Residence. Together with the residency, the gallery presents an annual group exhibition featuring the artists in residence during the exhibition year.</p>",

    "page.team.title": "Team",
    "page.team.intendant.role": "Owner and Intendant",
    "page.team.intendant.bio": "Patrick Huse is a Norwegian visual artist with more than 55 years of professional practice. He founded PHT; Studio Gallery in 2021 and established CRAFT; Gallery for Contemporary Art in 2026.",
    "page.team.admin.role": "Administrative Partner",
    "page.team.admin.bio": "Solveig M. Huse leads the gallery's administration and works closely with Patrick Huse on programme planning and partnerships.",
    "page.team.coop.role": "Gallery Cooperative & Technical Assistance",
    "page.team.coop.bio": "Nina Standerholen contributes to the gallery's daily operations and supports the technical realisation of exhibitions.",

    "page.visuals.title": "Visuals",
    "visuals.gallery": "The gallery",
    "page.visuals.intro": "Documentation, installation views and selected works from current and past exhibitions."
  },

  no: {
    "nav.home": "Hjem",
    "nav.program": "Program",
    "nav.visuals": "Bilder",
    "nav.about": "Om",
    "nav.team": "Medarbeidere",
    "nav.visit": "Besøk",
    "nav.contact": "Kontakt",

    "hero.title": "<span class=\"hero-name\">CRAFT</span><span class=\"hero-semicolon\">;</span> Galleri for samtidskunst",
    "hero.subtitle": "Etablert 2026",

    "programme.label": "Årsprogram",
    "programme.countOne": "utstilling",
    "programme.countMany": "utstillinger",

    "visit.hoursTitle": "Generelle åpningstider",
    "visit.hours": "Hver lørdag 12:00 – 17:00",
    "visit.period": "16. januar – 20. mars 2027",
    "visit.note": "Ellers <a href=\"#contact\">etter avtale</a>",
    "visit.map": "Vis i kart",
    "visit.hoursLink": "Se generelle åpningstider",

    "footer.contact": "Kontakt",
    "footer.email": "E-post",
    "footer.tel": "Tlf",
    "footer.address": "Besøksadresse",
    "footer.city": "2640 Vinstra, Norge",
    "footer.staff": "Medarbeidere",
    "footer.role.intendant": "Eier og intendant",
    "footer.role.admin": "Administrativ partner",
    "footer.role.coop": "Galleridrift & teknisk assistanse",
    "footer.partners": "Samarbeidspartnere",
    "footer.partner.municipality": "Nord-Fron kommune",
    "footer.partner.county": "Innlandet fylkeskommune",

    /* Subpages */
    "page.program.title": "Program",
    "page.program.intro": "Tre til fem utstillinger per år, ledsaget av forelesninger, framføringer, visninger, bokpresentasjoner og kunstnersamtaler.",

    "page.about.title": "Om",
    "page.about.body": "<p>CRAFT; galleri for samtidskunst ble etablert våren 2026 i den lille innlandsbyen Vinstra i Norge, 100 km nord for Lillehammer. Galleriet er det første profesjonelt fulltids drevne galleriet i kommunen.</p><p>Etter 55 år som yrkesaktiv billedkunstner startet Patrick Huse fra 2021 til 2025 PHT; Studio galleri i tilknytning til Patrick Huses studio og Skåbu Artist Residence. PHT; Studio galleri utviklet seg videre og ble bygget om i 2026 til CRAFT; galleri for samtidskunst.</p><p>Galleriet ble etablert som en del av og i samarbeid med SAR; Skåbu Artist Residence. Residensen vil i samarbeid med galleriet vise en fast årlig gruppeutstilling med kunstnerne som har arbeidsopphold i utstillingsåret.</p>",

    "page.team.title": "Medarbeidere",
    "page.team.intendant.role": "Eier og intendant",
    "page.team.intendant.bio": "Patrick Huse er norsk billedkunstner med over 55 år bak seg som yrkesaktiv. Han grunnla PHT; Studio galleri i 2021 og etablerte CRAFT; galleri for samtidskunst i 2026.",
    "page.team.admin.role": "Administrativ partner",
    "page.team.admin.bio": "Solveig M. Huse leder galleriets administrasjon og arbeider tett med Patrick Huse om programplanlegging og samarbeid.",
    "page.team.coop.role": "Galleridrift og teknisk assistanse",
    "page.team.coop.bio": "Nina Standerholen bidrar i galleriets daglige drift og støtter den tekniske gjennomføringen av utstillinger.",

    "page.visuals.title": "Bilder",
    "visuals.gallery": "Galleriet",
    "page.visuals.intro": "Dokumentasjon, installasjonsbilder og utvalgte verk fra nåværende og tidligere utstillinger."
  }
};

/* =====================
   I18N ENGINE
===================== */
function getStoredLang() {
  try {
    return localStorage.getItem("craft_lang") || "en";
  } catch (_) {
    return "en";
  }
}

function setStoredLang(lang) {
  try { localStorage.setItem("craft_lang", lang); } catch (_) {}
}

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  document.documentElement.lang = lang === "no" ? "no" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Update active state on language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderProgrammes(lang);
  renderVisuals(lang);
}

function initLangSwitch() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setStoredLang(lang);
      applyTranslations(lang);
    });
  });
}

/* =====================
   PROGRAMME RENDERING
===================== */
function renderProgrammes(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  document.querySelectorAll("[data-programme]").forEach((list) => {
    const exhibitions = PROGRAMMES[list.getAttribute("data-programme")] || [];
    list.innerHTML = exhibitions.map((exh) => renderExhibitionRow(exh, lang)).join("");
  });

  document.querySelectorAll("[data-programme-count]").forEach((el) => {
    const count = (PROGRAMMES[el.getAttribute("data-programme-count")] || []).length;
    el.textContent = `${count} ${dict[count === 1 ? "programme.countOne" : "programme.countMany"]}`;
  });
}

function renderWork(work, artist) {
  const size = work.size ? `, ${work.size.replace(/ /g, "&nbsp;")}` : "";
  return `
    <figure class="exh-work" style="--ratio: ${(work.width / work.height).toFixed(3)}">
      <img src="${work.src}" width="${work.width}" height="${work.height}" alt="${artist} — ${work.title}" loading="lazy" />
      <figcaption>${work.title}${size}</figcaption>
    </figure>`;
}

/* To verk per rad, i lik høyde og uten beskjæring */
function renderWorks(works, artist) {
  let rows = "";
  for (let i = 0; i < works.length; i += 2) {
    const pair = works.slice(i, i + 2).map((w) => renderWork(w, artist)).join("");
    const single = i + 1 === works.length ? " exh-works-row--single" : "";
    rows += `<div class="exh-works-row${single}">${pair}</div>`;
  }
  return `<div class="exh-works">${rows}</div>`;
}

/* Bildesiden: alle utstillinger som har bilder, nyeste år først */
function renderVisuals(lang) {
  const list = document.getElementById("visuals-list");
  if (!list) return;

  const years = Object.keys(PROGRAMMES).sort((a, b) => b - a);
  list.innerHTML = years
    .flatMap((year) => PROGRAMMES[year].map((exh) => renderVisualsGroup(exh, year, lang)))
    .join("");
}

function renderVisualsGroup(exh, year, lang) {
  const works = exh.works || (exh.feature ? [exh.feature.image] : []);
  if (!works.length) return "";

  const artist = exh.artists[0].name;
  return `
    <section class="visuals-group">
      <div class="visuals-head">
        <h2 class="visuals-title">${exh.title[lang] || exh.title}</h2>
        <p class="visuals-artist">${artist}</p>
        <p class="exh-row-dates">${exh.dates[lang]} ${year}</p>
      </div>
      ${renderWorks(works, artist)}
    </section>`;
}

function renderExhibitionRow(exh, lang) {
  const artist = exh.artists ? exh.artists[0].name : "";
  let main = `<h3 class="exh-row-title">${exh.title[lang] || exh.title}</h3>`;

  (exh.artists || []).forEach((a) => {
    const medium = a.medium ? ` <span class="exh-row-medium">${a.medium[lang]}</span>` : "";
    main += `<div class="exh-row-artist">${a.name}${medium}</div>`;
  });

  if (exh.subtitle) {
    main += `<div class="exh-row-artist">${exh.subtitle[lang]}</div>`;
  }

  if (exh.artistsList) {
    main += `<ul class="exh-row-names">${exh.artistsList.map((n) => `<li>${n}</li>`).join("")}</ul>`;
  }

  if (exh.opening) {
    main += `
      <div class="exh-row-opening">
        <p class="exh-row-opening-time">${exh.opening.time[lang]}</p>
        <p>${exh.opening.text[lang]}</p>
      </div>`;
  }

  if (exh.visitHours) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const hoursHref = document.getElementById("visit") ? "#visit" : "index.html#visit";
    main += `<a class="exh-row-visit-link" href="${hoursHref}">${dict["visit.hoursLink"]} →</a>`;
  }

  if (exh.works) {
    main += renderWorks(exh.works, artist);
  }

  if (exh.feature) {
    main += `
      <div class="exh-feature">
        ${renderWork(exh.feature.image, artist)}
        <p>${exh.feature.text[lang]}</p>
      </div>`;
  }

  return `
    <article class="exh-row">
      <div class="exh-row-dates">${exh.dates[lang]}</div>
      <div class="exh-row-main">${main}</div>
    </article>`;
}

/* =====================
   MOBILE NAV (FAB DROPDOWN)
===================== */
function initMobileNav() {
  const fab = document.querySelector(".fab");
  const nav = document.querySelector(".nav");
  if (!fab || !nav) return;

  let isOpen = false;

  function setMenu(open) {
    isOpen = open;
    fab.classList.toggle("is-open", open);
    fab.setAttribute("aria-expanded", String(open));
    fab.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    nav.classList.remove(open ? "collapse" : "transition");
    nav.classList.add(open ? "transition" : "collapse");

    nav.classList.toggle("is-expanded", open);
    nav.classList.toggle("is-collapsed", !open);
    nav.classList.toggle("is-open", open);
  }

  fab.addEventListener("click", () => setMenu(!isOpen));

  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    if (window.innerWidth <= 680) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) setMenu(false);
  });
}

/* =====================
   INIT
===================== */
document.addEventListener("DOMContentLoaded", () => {
  const lang = getStoredLang();
  applyTranslations(lang);
  initLangSwitch();
  initMobileNav();
});
