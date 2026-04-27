/* ══════════════════════════════════════════════════════════
   EduPeak — script.js
   Handles: SPA routing, dynamic content, search, filters
══════════════════════════════════════════════════════════ */

"use strict";

// ══════════════════════════════════════════════════════════
//  DATA — SUBJECTS
// ══════════════════════════════════════════════════════════
const subjects = [
  {
    id: "physics",
    name: "Physics",
    icon: "fas fa-atom",
    color: "#06b6d4",
    gradient: "linear-gradient(135deg,#0e7490,#06b6d4)",
    tag: "science",
    desc: "Class 11 & 12 — Mechanics, Optics, Electricity, Modern Physics",
    chapters: 15,
    notes: 18,
    papers: 8,
    books: 3,
    videos: 8
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "fas fa-flask",
    color: "#10b981",
    gradient: "linear-gradient(135deg,#047857,#10b981)",
    tag: "science",
    desc: "Class 11 & 12 — Organic, Inorganic, Physical Chemistry",
    chapters: 16,
    notes: 20,
    papers: 8,
    books: 3,
    videos: 8
  },
  {
    id: "mathematics",
    name: "Mathematics",
    icon: "fas fa-square-root-alt",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg,#b45309,#f59e0b)",
    tag: "maths",
    desc: "Class 11 & 12 — Calculus, Algebra, Trigonometry, Statistics",
    chapters: 16,
    notes: 22,
    papers: 10,
    books: 2,
    videos: 9
  },
  {
    id: "biology",
    name: "Biology",
    icon: "fas fa-dna",
    color: "#8b5cf6",
    gradient: "linear-gradient(135deg,#6d28d9,#8b5cf6)",
    tag: "science",
    desc: "Class 11 & 12 — Botany, Zoology, Genetics, Ecology",
    chapters: 22,
    notes: 24,
    papers: 8,
    books: 2,
    videos: 8
  },
  {
    id: "english",
    name: "English",
    icon: "fas fa-book-open",
    color: "#f97316",
    gradient: "linear-gradient(135deg,#c2410c,#f97316)",
    tag: "science",
    desc: "Class 11 & 12 — Literature, Grammar, Writing Skills",
    chapters: 10,
    notes: 12,
    papers: 6,
    books: 2,
    videos: 4
  },
  {
    id: "economics",
    name: "Economics",
    icon: "fas fa-chart-line",
    color: "#ec4899",
    gradient: "linear-gradient(135deg,#be185d,#ec4899)",
    tag: "commerce",
    desc: "Class 11 & 12 — Micro, Macro, Statistics for Economics",
    chapters: 14,
    notes: 14,
    papers: 6,
    books: 2,
    videos: 5
  },
  {
    id: "computer",
    name: "Computer Science",
    icon: "fas fa-laptop-code",
    color: "#14b8a6",
    gradient: "linear-gradient(135deg,#0f766e,#14b8a6)",
    tag: "science",
    desc: "Class 11 & 12 — Python, Data Structures, DBMS, Networks",
    chapters: 12,
    notes: 14,
    papers: 5,
    books: 2,
    videos: 6
  },
  {
    id: "accountancy",
    name: "Accountancy",
    icon: "fas fa-calculator",
    color: "#6366f1",
    gradient: "linear-gradient(135deg,#4338ca,#6366f1)",
    tag: "commerce",
    desc: "Class 11 & 12 — Journal, Ledger, Final Accounts, Partnership",
    chapters: 15,
    notes: 16,
    papers: 6,
    books: 2,
    videos: 5
  }
];


// ══════════════════════════════════════════════════════════
//  DATA — NOTES
// ══════════════════════════════════════════════════════════
const notes = [
  // Physics
  { id:"n1", subject:"Physics", title:"Laws of Motion — Complete Notes", desc:"Newton's 3 laws, friction, circular motion with solved examples.", chapter:"Ch 5", pages:"22 pages", type:"notes" },
  { id:"n2", subject:"Physics", title:"Electrostatics & Coulomb's Law", desc:"Electric field, potential, capacitors and Gauss's theorem.", chapter:"Ch 1", pages:"28 pages", type:"notes" },
  { id:"n3", subject:"Physics", title:"Optics — Ray & Wave Optics", desc:"Reflection, refraction, lenses, diffraction and interference.", chapter:"Ch 9", pages:"30 pages", type:"notes" },
  { id:"n4", subject:"Physics", title:"Modern Physics — Atoms & Nuclei", desc:"Bohr's model, radioactivity, nuclear reactions.", chapter:"Ch 12", pages:"18 pages", type:"notes" },

  // Chemistry
  { id:"n5", subject:"Chemistry", title:"Organic Chemistry Basics", desc:"IUPAC nomenclature, isomerism, reactions of alkanes/alkenes.", chapter:"Ch 12", pages:"34 pages", type:"notes" },
  { id:"n6", subject:"Chemistry", title:"Chemical Equilibrium", desc:"Kp, Kc, Le Chatelier's principle, ionic equilibrium.", chapter:"Ch 7", pages:"24 pages", type:"notes" },
  { id:"n7", subject:"Chemistry", title:"Electrochemistry", desc:"Electrolytic cells, galvanic cells, Faraday's laws, corrosion.", chapter:"Ch 3", pages:"26 pages", type:"notes" },
  { id:"n8", subject:"Chemistry", title:"p-Block Elements", desc:"Groups 13–18, properties, uses and reactions.", chapter:"Ch 11", pages:"32 pages", type:"notes" },

  // Mathematics
  { id:"n9",  subject:"Mathematics", title:"Calculus — Derivatives & Applications", desc:"Limits, derivatives, maxima/minima, rate of change.", chapter:"Ch 5", pages:"40 pages", type:"notes" },
  { id:"n10", subject:"Mathematics", title:"Matrices & Determinants", desc:"Types, operations, inverse, Cramer's rule.", chapter:"Ch 3", pages:"28 pages", type:"notes" },
  { id:"n11", subject:"Mathematics", title:"Integration — Definite & Indefinite", desc:"All standard formulas, by parts, substitution, definite integrals.", chapter:"Ch 7", pages:"36 pages", type:"notes" },
  { id:"n12", subject:"Mathematics", title:"Probability & Statistics", desc:"Bayes' theorem, Binomial distribution, mean & variance.", chapter:"Ch 13", pages:"22 pages", type:"notes" },

  // Biology
  { id:"n13", subject:"Biology", title:"Cell Biology — Structure & Function", desc:"Cell organelles, cell division, cell cycle, mitosis & meiosis.", chapter:"Ch 8", pages:"30 pages", type:"notes" },
  { id:"n14", subject:"Biology", title:"Genetics — Mendelian Inheritance", desc:"Laws of inheritance, monohybrid, dihybrid crosses, codominance.", chapter:"Ch 5", pages:"28 pages", type:"notes" },
  { id:"n15", subject:"Biology", title:"Photosynthesis & Respiration", desc:"Light & dark reactions, ETC, glycolysis, Krebs cycle.", chapter:"Ch 13", pages:"24 pages", type:"notes" },
  { id:"n16", subject:"Biology", title:"Human Reproduction & Embryology", desc:"Male/female reproductive system, fertilisation, development.", chapter:"Ch 3", pages:"22 pages", type:"notes" },

  // Economics
  { id:"n17", subject:"Economics", title:"Demand & Supply Analysis", desc:"Law of demand/supply, elasticity, price determination.", chapter:"Ch 2", pages:"18 pages", type:"notes" },
  { id:"n18", subject:"Economics", title:"National Income Accounting", desc:"GDP, GNP, NNP, methods of measurement.", chapter:"Ch 7", pages:"20 pages", type:"notes" },

  // Computer
  { id:"n19", subject:"Computer Science", title:"Python — Functions & Modules", desc:"Built-in functions, user-defined functions, recursion, modules.", chapter:"Ch 6", pages:"22 pages", type:"notes" },
  { id:"n20", subject:"Computer Science", title:"Data Structures in Python", desc:"Lists, stacks, queues, linked lists, sorting algorithms.", chapter:"Ch 8", pages:"28 pages", type:"notes" }
];


// ══════════════════════════════════════════════════════════
//  DATA — BOOKS (PDF Links — placeholder NCERT PDFs)
// ══════════════════════════════════════════════════════════
const books = [
  // Physics
  { id:"b1", subject:"Physics", title:"NCERT Physics Part I — Class 11", desc:"Mechanics, Thermodynamics, Oscillations & Waves.", type:"book", pages:"478 pages", size:"15.2 MB", url:"https://ncert.nic.in/textbook/pdf/keph1.zip" },
  { id:"b2", subject:"Physics", title:"NCERT Physics Part II — Class 11", desc:"Thermal Properties, Thermodynamics, Oscillations.", type:"book", pages:"250 pages", size:"10.1 MB", url:"https://ncert.nic.in/textbook/pdf/keph2.zip" },
  { id:"b3", subject:"Physics", title:"NCERT Physics Part I — Class 12", desc:"Electrostatics, Current Electricity, Magnetic Effects.", type:"book", pages:"340 pages", size:"13.5 MB", url:"https://ncert.nic.in/textbook/pdf/leph1.zip" },
  { id:"b4", subject:"Physics", title:"NCERT Physics Part II — Class 12", desc:"Optics, Dual Nature, Atoms, Nuclei, Semiconductors.", type:"book", pages:"280 pages", size:"11.2 MB", url:"https://ncert.nic.in/textbook/pdf/leph2.zip" },

  // Chemistry
  { id:"b5", subject:"Chemistry", title:"NCERT Chemistry Part I — Class 11", desc:"Basic Concepts, Structure, States of Matter, Thermodynamics.", type:"book", pages:"268 pages", size:"9.8 MB", url:"https://ncert.nic.in/textbook/pdf/kech1.zip" },
  { id:"b6", subject:"Chemistry", title:"NCERT Chemistry Part II — Class 11", desc:"Equilibrium, Redox, Hydrogen, s-Block, Organic.", type:"book", pages:"261 pages", size:"10.3 MB", url:"https://ncert.nic.in/textbook/pdf/kech2.zip" },
  { id:"b7", subject:"Chemistry", title:"NCERT Chemistry Part I — Class 12", desc:"Solutions, Electrochemistry, Chemical Kinetics, Surface.", type:"book", pages:"275 pages", size:"10.7 MB", url:"https://ncert.nic.in/textbook/pdf/lech1.zip" },
  { id:"b8", subject:"Chemistry", title:"NCERT Chemistry Part II — Class 12", desc:"p-Block, d-Block, Coordination, Haloalkanes, Biomolecules.", type:"book", pages:"252 pages", size:"10.2 MB", url:"https://ncert.nic.in/textbook/pdf/lech2.zip" },

  // Mathematics
  { id:"b9",  subject:"Mathematics", title:"NCERT Mathematics — Class 11", desc:"Sets, Relations, Trigonometry, Algebra, Conic Sections.", type:"book", pages:"363 pages", size:"14.1 MB", url:"https://ncert.nic.in/textbook/pdf/kemh1.zip" },
  { id:"b10", subject:"Mathematics", title:"NCERT Mathematics — Class 12 Part I", desc:"Relations, Inverse Trig, Matrices, Determinants, Continuity.", type:"book", pages:"282 pages", size:"11.4 MB", url:"https://ncert.nic.in/textbook/pdf/lemh1.zip" },
  { id:"b11", subject:"Mathematics", title:"NCERT Mathematics — Class 12 Part II", desc:"Integration, Area, Differential Equations, Vectors, 3D.", type:"book", pages:"276 pages", size:"11.0 MB", url:"https://ncert.nic.in/textbook/pdf/lemh2.zip" },

  // Biology
  { id:"b12", subject:"Biology", title:"NCERT Biology — Class 11", desc:"Diversity in Living, Cell Biology, Plant & Animal Physiology.", type:"book", pages:"374 pages", size:"16.2 MB", url:"https://ncert.nic.in/textbook/pdf/kebo1.zip" },
  { id:"b13", subject:"Biology", title:"NCERT Biology — Class 12", desc:"Reproduction, Genetics, Biology in Human Welfare, Ecology.", type:"book", pages:"321 pages", size:"13.8 MB", url:"https://ncert.nic.in/textbook/pdf/lebo1.zip" },

  // Economics
  { id:"b14", subject:"Economics", title:"NCERT Microeconomics — Class 12", desc:"Introduction to Microeconomics, theory of consumer behaviour.", type:"book", pages:"122 pages", size:"5.1 MB", url:"https://ncert.nic.in/textbook/pdf/leco1.zip" },
  { id:"b15", subject:"Economics", title:"NCERT Macroeconomics — Class 12", desc:"National Income, Money, Banking, Government Budget.", type:"book", pages:"136 pages", size:"5.6 MB", url:"https://ncert.nic.in/textbook/pdf/leco2.zip" },

  // Computer
  { id:"b16", subject:"Computer Science", title:"NCERT Computer Science — Class 11", desc:"Python basics, flow control, functions, file I/O.", type:"book", pages:"247 pages", size:"9.4 MB", url:"https://ncert.nic.in/textbook/pdf/kecs1.zip" },
  { id:"b17", subject:"Computer Science", title:"NCERT Computer Science — Class 12", desc:"Data structures, DBMS, networking, cybersecurity.", type:"book", pages:"230 pages", size:"9.0 MB", url:"https://ncert.nic.in/textbook/pdf/lecs1.zip" }
];


// ══════════════════════════════════════════════════════════
//  DATA — QUESTION PAPERS
// ══════════════════════════════════════════════════════════
const papers = [
  // Physics
  { id:"p1",  subject:"Physics", title:"CBSE Board Paper 2024 — Physics", desc:"Official CBSE Class 12 Physics paper with marking scheme.", year:"2024", type:"paper", marks:"70 marks", url:"#" },
  { id:"p2",  subject:"Physics", title:"CBSE Board Paper 2023 — Physics", desc:"Official CBSE Class 12 Physics paper with solutions.", year:"2023", type:"paper", marks:"70 marks", url:"#" },
  { id:"p3",  subject:"Physics", title:"CBSE Sample Paper 2024 — Physics", desc:"CBSE issued sample paper with blueprint for 2024 exam.", year:"2024", type:"paper", marks:"70 marks", url:"#" },
  { id:"p4",  subject:"Physics", title:"Physics — Chapter-wise MCQ Bank", desc:"800+ MCQs for all chapters, ideal for JEE/NEET preparation.", year:"2024", type:"paper", marks:"Practice", url:"#" },

  // Chemistry
  { id:"p5",  subject:"Chemistry", title:"CBSE Board Paper 2024 — Chemistry", desc:"Official CBSE Class 12 Chemistry paper with solutions.", year:"2024", type:"paper", marks:"70 marks", url:"#" },
  { id:"p6",  subject:"Chemistry", title:"CBSE Board Paper 2023 — Chemistry", desc:"Official CBSE Class 12 Chemistry paper.", year:"2023", type:"paper", marks:"70 marks", url:"#" },
  { id:"p7",  subject:"Chemistry", title:"Organic Chemistry Practice Set", desc:"50 questions covering IUPAC, reactions, mechanisms.", year:"2024", type:"paper", marks:"Practice", url:"#" },

  // Mathematics
  { id:"p8",  subject:"Mathematics", title:"CBSE Board Paper 2024 — Maths", desc:"Official CBSE Class 12 Mathematics board paper.", year:"2024", type:"paper", marks:"80 marks", url:"#" },
  { id:"p9",  subject:"Mathematics", title:"CBSE Board Paper 2023 — Maths", desc:"Previous year Class 12 Maths paper with solutions.", year:"2023", type:"paper", marks:"80 marks", url:"#" },
  { id:"p10", subject:"Mathematics", title:"Calculus — Topic-wise Test Paper", desc:"30 questions covering derivatives, integrals, applications.", year:"2024", type:"paper", marks:"Practice", url:"#" },
  { id:"p11", subject:"Mathematics", title:"CBSE 10-Year Maths Paper Set", desc:"2014–2024 previous year papers bundled together.", year:"2014-24", type:"paper", marks:"Bundle", url:"#" },

  // Biology
  { id:"p12", subject:"Biology", title:"CBSE Board Paper 2024 — Biology", desc:"Official CBSE Class 12 Biology paper + solutions.", year:"2024", type:"paper", marks:"70 marks", url:"#" },
  { id:"p13", subject:"Biology", title:"CBSE Board Paper 2023 — Biology", desc:"Previous year CBSE Class 12 Biology paper.", year:"2023", type:"paper", marks:"70 marks", url:"#" },
  { id:"p14", subject:"Biology", title:"NEET Biology Practice Paper", desc:"200 MCQs — Botany + Zoology, NEET pattern.", year:"2024", type:"paper", marks:"180 marks", url:"#" },

  // Economics
  { id:"p15", subject:"Economics", title:"CBSE Board Paper 2024 — Economics", desc:"Official CBSE Class 12 Economics paper with marking scheme.", year:"2024", type:"paper", marks:"80 marks", url:"#" },
  { id:"p16", subject:"Economics", title:"CBSE Sample Paper — Economics 2024", desc:"CBSE issued sample economics paper with solutions.", year:"2024", type:"paper", marks:"80 marks", url:"#" },

  // Computer
  { id:"p17", subject:"Computer Science", title:"CBSE Board Paper 2024 — CS", desc:"Official CBSE Class 12 Computer Science board paper.", year:"2024", type:"paper", marks:"70 marks", url:"#" },
  { id:"p18", subject:"Computer Science", title:"Python Practice Question Bank", desc:"150 programming questions — functions, OOP, file handling.", year:"2024", type:"paper", marks:"Practice", url:"#" }
];


// ══════════════════════════════════════════════════════════
//  DATA — VIDEO LECTURES
// ══════════════════════════════════════════════════════════
const videos = [
  // Physics
  { id:"v1",  subject:"Physics", title:"Laws of Motion — Complete Chapter", channel:"Physics Wallah", duration:"1h 45m", videoId:"2pLMCn24fHs", type:"video" },
  { id:"v2",  subject:"Physics", title:"Electrostatics Full Chapter — Class 12", channel:"Vedantu", duration:"2h 10m", videoId:"ndkG8HMqCFo", type:"video" },
  { id:"v3",  subject:"Physics", title:"Ray Optics — All Concepts Explained", channel:"Khan Academy India", duration:"1h 30m", videoId:"ypMnMCbMJKQ", type:"video" },
  { id:"v4",  subject:"Physics", title:"Modern Physics — Atoms & Nuclei", channel:"Physics Wallah", duration:"1h 55m", videoId:"pLHjp31cMzs", type:"video" },

  // Chemistry
  { id:"v5",  subject:"Chemistry", title:"Organic Chemistry — Full Basics", channel:"Unacademy", duration:"2h 00m", videoId:"vZ32sGnuNjk", type:"video" },
  { id:"v6",  subject:"Chemistry", title:"Chemical Bonding — Complete Chapter", channel:"Vedantu", duration:"1h 40m", videoId:"OHFGXfWB_r4", type:"video" },
  { id:"v7",  subject:"Chemistry", title:"Electrochemistry — Class 12 Full Chapter", channel:"Physics Wallah", duration:"1h 50m", videoId:"GcPBt7GlQEo", type:"video" },

  // Mathematics
  { id:"v8",  subject:"Mathematics", title:"Limits & Derivatives — Class 11", channel:"Cuemath", duration:"1h 20m", videoId:"riXcZT2ICjA", type:"video" },
  { id:"v9",  subject:"Mathematics", title:"Integration All Formulas & Methods", channel:"Physics Wallah", duration:"2h 15m", videoId:"9Y9xv0uqCGk", type:"video" },
  { id:"v10", subject:"Mathematics", title:"Matrices & Determinants — Class 12", channel:"Vedantu", duration:"1h 30m", videoId:"aKghTSEGKtU", type:"video" },
  { id:"v11", subject:"Mathematics", title:"3D Geometry — Class 12 Full Chapter", channel:"Unacademy", duration:"1h 45m", videoId:"OmJ-4B-mS-Y", type:"video" },

  // Biology
  { id:"v12", subject:"Biology", title:"Cell Division — Mitosis & Meiosis", channel:"Aakash Institute", duration:"1h 10m", videoId:"f-ldPgEfAHI", type:"video" },
  { id:"v13", subject:"Biology", title:"Genetics — Mendelian Laws Explained", channel:"Vedantu", duration:"1h 25m", videoId:"eEUvRrhmcxM", type:"video" },
  { id:"v14", subject:"Biology", title:"Photosynthesis — Light & Dark Reactions", channel:"Khan Academy India", duration:"55m", videoId:"GR2GA7chA_c", type:"video" },

  // Economics
  { id:"v15", subject:"Economics", title:"Theory of Demand — Class 11", channel:"Ecoholics", duration:"1h 00m", videoId:"HnAHpyb5ByY", type:"video" },
  { id:"v16", subject:"Economics", title:"National Income — Concepts & Methods", channel:"Unacademy", duration:"1h 15m", videoId:"WV9sBkNagRQ", type:"video" },

  // Computer
  { id:"v17", subject:"Computer Science", title:"Python for Beginners — Complete Course", channel:"CodeWithHarry", duration:"2h 30m", videoId:"gfDE2a7MKjA", type:"video" },
  { id:"v18", subject:"Computer Science", title:"Data Structures in Python", channel:"Apna College", duration:"1h 50m", videoId:"pkYVOmU3MgA", type:"video" }
];


// ══════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════
let currentPage = "home";
let currentFilter = "all";


// ══════════════════════════════════════════════════════════
//  ROUTING — Show a page
// ══════════════════════════════════════════════════════════
/**
 * showPage(pageId)
 * Hides all pages and shows the target one, re-renders content
 */
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));

  // Show target
  const target = document.getElementById("page-" + pageId);
  if (!target) return;
  target.classList.add("active");
  currentPage = pageId;

  // Update active nav link
  document.querySelectorAll(".nav-link").forEach(a => {
    a.classList.toggle("active", a.dataset.page === pageId);
  });

  // Close mobile menu
  closeMenu();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Render dynamic content
  renderPage(pageId);
}

/**
 * renderPage — dispatches rendering based on page
 */
function renderPage(pageId) {
  currentFilter = "all";
  switch (pageId) {
    case "home":     renderHome();     break;
    case "subjects": renderSubjects(); break;
    case "notes":    renderNotes();    break;
    case "books":    renderBooks();    break;
    case "papers":   renderPapers();   break;
    case "videos":   renderVideos();   break;
  }
}


// ══════════════════════════════════════════════════════════
//  HOME PAGE
// ══════════════════════════════════════════════════════════
function renderHome() {
  const container = document.getElementById("homeSubjectCards");
  if (!container) return;
  container.innerHTML = subjects.map(s => `
    <div class="showcase-card" onclick="filterAndShow('${s.name}')">
      <div class="sc-icon" style="background:${s.gradient}; color:#fff;">
        <i class="${s.icon}"></i>
      </div>
      <h3>${s.name}</h3>
      <p>${s.chapters} Chapters</p>
    </div>
  `).join("");
}


// ══════════════════════════════════════════════════════════
//  SUBJECTS PAGE
// ══════════════════════════════════════════════════════════
function renderSubjects(filter = "all") {
  const grid = document.getElementById("subjectsGrid");
  if (!grid) return;

  const filtered = filter === "all" ? subjects : subjects.filter(s => s.tag === filter);

  grid.innerHTML = filtered.length === 0
    ? emptyState("No subjects found in this category.")
    : filtered.map(subjectCard).join("");
}

/**
 * Build a subject card HTML string
 */
function subjectCard(s) {
  return `
  <div class="subject-card" data-tag="${s.tag}">
    <div class="sc-header" style="background:${s.gradient}">
      <div class="sc-icon" style="background:rgba(255,255,255,.2)">
        <i class="${s.icon}"></i>
      </div>
      <div>
        <h3>${s.name}</h3>
        <p>Class 11 &amp; 12</p>
      </div>
    </div>
    <div class="sc-body">
      <p style="font-size:.85rem;color:var(--text-muted);margin-bottom:1rem">${s.desc}</p>
      <div class="sc-links">
        <button class="sc-link-btn" onclick="filterAndShow('${s.name}','notes')">
          <i class="fas fa-file-alt"></i> Notes
        </button>
        <button class="sc-link-btn" onclick="filterAndShow('${s.name}','books')">
          <i class="fas fa-book"></i> Books
        </button>
        <button class="sc-link-btn" onclick="filterAndShow('${s.name}','papers')">
          <i class="fas fa-scroll"></i> Papers
        </button>
        <button class="sc-link-btn" onclick="filterAndShow('${s.name}','videos')">
          <i class="fas fa-video"></i> Videos
        </button>
      </div>
      <div class="sc-meta">
        <span><i class="fas fa-layer-group"></i> ${s.chapters} Chapters</span>
        <span><i class="fas fa-file-alt"></i> ${s.notes} Notes</span>
        <span><i class="fas fa-video"></i> ${s.videos} Videos</span>
      </div>
    </div>
  </div>`;
}

/**
 * filterSubjects — called by filter bar buttons on subjects page
 */
function filterSubjects(tag, btn) {
  currentFilter = tag;
  document.querySelectorAll("#page-subjects .filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderSubjects(tag);
}


// ══════════════════════════════════════════════════════════
//  NOTES PAGE
// ══════════════════════════════════════════════════════════
function renderNotes(filter = "all") {
  buildFilterBar("notesFilter", filter, (subj, btn) => {
    document.querySelectorAll("#notesFilter .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderNoteCards(subj);
  });
  renderNoteCards(filter);
}

function renderNoteCards(filter) {
  const grid = document.getElementById("notesGrid");
  const data = filter === "all" ? notes : notes.filter(n => n.subject === filter);
  grid.innerHTML = data.length === 0
    ? emptyState("No notes found for this subject.")
    : data.map(n => noteCard(n)).join("");
}

function noteCard(n) {
  const subj = subjects.find(s => s.name === n.subject) || {};
  return `
  <div class="content-card">
    <div class="cc-top">
      <div class="cc-icon" style="background:${colorAlpha(subj.color||'#f59e0b',15)};border:1px solid ${colorAlpha(subj.color||'#f59e0b',30)};color:${subj.color||'#f59e0b'}">
        <i class="${subj.icon||'fas fa-file-alt'}"></i>
      </div>
      <span class="cc-badge badge-notes">Notes</span>
    </div>
    <div class="cc-subject">${n.subject} · ${n.chapter}</div>
    <div class="cc-title">${n.title}</div>
    <div class="cc-desc">${n.desc}</div>
    <div class="cc-meta">
      <span><i class="fas fa-file-alt"></i> ${n.pages}</span>
      <span><i class="fas fa-eye"></i> Free</span>
    </div>
    <a href="#" class="cc-action action-notes" onclick="openNote('${n.id}'); return false;">
      <i class="fas fa-book-open"></i> View Notes
    </a>
  </div>`;
}


// ══════════════════════════════════════════════════════════
//  BOOKS PAGE
// ══════════════════════════════════════════════════════════
function renderBooks(filter = "all") {
  buildFilterBar("booksFilter", filter, (subj, btn) => {
    document.querySelectorAll("#booksFilter .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderBookCards(subj);
  });
  renderBookCards(filter);
}

function renderBookCards(filter) {
  const grid = document.getElementById("booksGrid");
  const data = filter === "all" ? books : books.filter(b => b.subject === filter);
  grid.innerHTML = data.length === 0
    ? emptyState("No books found for this subject.")
    : data.map(b => bookCard(b)).join("");
}

function bookCard(b) {
  const subj = subjects.find(s => s.name === b.subject) || {};
  return `
  <div class="content-card">
    <div class="cc-top">
      <div class="cc-icon" style="background:rgba(16,185,129,.15);border:1px solid rgba(16,185,129,.3);color:#10b981">
        <i class="fas fa-book"></i>
      </div>
      <span class="cc-badge badge-book">PDF Book</span>
    </div>
    <div class="cc-subject">${b.subject}</div>
    <div class="cc-title">${b.title}</div>
    <div class="cc-desc">${b.desc}</div>
    <div class="cc-meta">
      <span><i class="fas fa-file-pdf"></i> ${b.pages}</span>
      <span><i class="fas fa-download"></i> ${b.size}</span>
    </div>
    <a href="${b.url}" target="_blank" class="cc-action action-book">
      <i class="fas fa-download"></i> Download PDF
    </a>
  </div>`;
}


// ══════════════════════════════════════════════════════════
//  PAPERS PAGE
// ══════════════════════════════════════════════════════════
function renderPapers(filter = "all") {
  buildFilterBar("papersFilter", filter, (subj, btn) => {
    document.querySelectorAll("#papersFilter .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderPaperCards(subj);
  });
  renderPaperCards(filter);
}

function renderPaperCards(filter) {
  const grid = document.getElementById("papersGrid");
  const data = filter === "all" ? papers : papers.filter(p => p.subject === filter);
  grid.innerHTML = data.length === 0
    ? emptyState("No question papers found for this subject.")
    : data.map(p => paperCard(p)).join("");
}

function paperCard(p) {
  return `
  <div class="content-card">
    <div class="cc-top">
      <div class="cc-icon" style="background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.3);color:#ef4444">
        <i class="fas fa-scroll"></i>
      </div>
      <span class="cc-badge badge-paper">${p.year}</span>
    </div>
    <div class="cc-subject">${p.subject}</div>
    <div class="cc-title">${p.title}</div>
    <div class="cc-desc">${p.desc}</div>
    <div class="cc-meta">
      <span><i class="fas fa-pen-nib"></i> ${p.marks}</span>
      <span><i class="fas fa-calendar"></i> ${p.year}</span>
    </div>
    <a href="${p.url}" target="_blank" class="cc-action action-paper"
       onclick="p.url==='#'?alert('This paper will be available soon! Check back later.'):null; return p.url!=='#';">
      <i class="fas fa-download"></i> Download Paper
    </a>
  </div>`;
}


// ══════════════════════════════════════════════════════════
//  VIDEOS PAGE
// ══════════════════════════════════════════════════════════
function renderVideos(filter = "all") {
  buildFilterBar("videosFilter", filter, (subj, btn) => {
    document.querySelectorAll("#videosFilter .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderVideoCards(subj);
  });
  renderVideoCards(filter);
}

function renderVideoCards(filter) {
  const grid = document.getElementById("videosGrid");
  const data = filter === "all" ? videos : videos.filter(v => v.subject === filter);
  grid.innerHTML = data.length === 0
    ? emptyState("No videos found for this subject.")
    : data.map(v => videoCard(v)).join("");
}

function videoCard(v) {
  return `
  <div class="video-card">
    <div class="video-embed-wrapper">
      <!-- Thumbnail overlay: click to load actual iframe (lazy load) -->
      <div class="video-thumbnail" id="thumb-${v.id}" onclick="loadVideo('${v.id}','${v.videoId}')">
        <img src="https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg"
             alt="${v.title}"
             style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.7"
             onerror="this.style.display='none'"/>
        <div class="play-btn"><i class="fas fa-play"></i></div>
        <div class="thumb-label">${v.title}</div>
      </div>
      <!-- iframe injected on click -->
      <div id="iframe-${v.id}"></div>
    </div>
    <div class="video-info">
      <h3>${v.title}</h3>
      <div class="vi-meta">
        <span><i class="fab fa-youtube" style="color:#ef4444"></i> ${v.channel}</span>
        <span class="vi-subject">${v.subject}</span>
      </div>
      <div style="font-size:.78rem;color:var(--text-muted);margin-top:.35rem">
        <i class="fas fa-clock"></i> ${v.duration}
      </div>
    </div>
  </div>`;
}

/**
 * Lazy-load a YouTube iframe on thumbnail click
 */
function loadVideo(id, videoId) {
  const thumb = document.getElementById("thumb-" + id);
  const iframeBox = document.getElementById("iframe-" + id);
  if (!thumb || !iframeBox) return;

  iframeBox.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      style="position:absolute;top:0;left:0;width:100%;height:100%">
    </iframe>`;
  thumb.classList.add("hidden");
}


// ══════════════════════════════════════════════════════════
//  FILTER BAR BUILDER
// ══════════════════════════════════════════════════════════
/**
 * Builds the subject filter bar dynamically for content pages
 */
function buildFilterBar(containerId, activeFilter, onClickFn) {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.built) return; // Build once
  container.dataset.built = "1";

  const subjectNames = [...new Set(
    [...notes, ...books, ...papers, ...videos].map(item => item.subject)
  )].sort();

  const allBtn = document.createElement("button");
  allBtn.className = "filter-btn" + (activeFilter === "all" ? " active" : "");
  allBtn.textContent = "All";
  allBtn.onclick = () => onClickFn("all", allBtn);
  container.appendChild(allBtn);

  subjectNames.forEach(name => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (activeFilter === name ? " active" : "");
    btn.textContent = name;
    btn.onclick = () => onClickFn(name, btn);
    container.appendChild(btn);
  });
}


// ══════════════════════════════════════════════════════════
//  SEARCH
// ══════════════════════════════════════════════════════════
let searchTimeout = null;

/**
 * handleSearch — debounced live search
 */
function handleSearch(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => liveSearch(query), 250);
}

/**
 * liveSearch — fills dropdown & search results page
 */
function liveSearch(query) {
  const dropdown = document.getElementById("searchDropdown");
  const q = query.trim().toLowerCase();

  if (!q) {
    dropdown.classList.remove("open");
    return;
  }

  // Search across all data
  const allItems = [...notes, ...books, ...papers, ...videos];
  const results = allItems.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.subject.toLowerCase().includes(q) ||
    (item.desc && item.desc.toLowerCase().includes(q))
  ).slice(0, 8);

  if (results.length === 0) {
    dropdown.innerHTML = `<div class="sd-no-result"><i class="fas fa-search"></i> No results for "<strong>${escHtml(query)}</strong>"</div>`;
  } else {
    dropdown.innerHTML = results.map(item => {
      const subj = subjects.find(s => s.name === item.subject) || {};
      const page = { notes:"notes", book:"books", paper:"papers", video:"videos" }[item.type] || "notes";
      return `
      <div class="sd-item" onclick="goToSearchResult('${item.subject}','${page}')">
        <div class="sd-icon" style="background:${colorAlpha(subj.color||'#f59e0b',15)};color:${subj.color||'#f59e0b'}">
          <i class="${subj.icon||'fas fa-file'}"></i>
        </div>
        <div class="sd-text">
          <strong>${highlightMatch(item.title, q)}</strong>
          <span>${item.subject} · ${capitalize(item.type)}</span>
        </div>
      </div>`;
    }).join("");
  }

  dropdown.classList.add("open");
}

/**
 * goToSearchResult — navigate to page with filter applied
 */
function goToSearchResult(subject, page) {
  document.getElementById("searchDropdown").classList.remove("open");
  document.getElementById("globalSearch").value = "";
  filterAndShow(subject, page);
}

/**
 * filterAndShow(subject, pageType)
 * Navigate to a content page and pre-filter by subject
 */
function filterAndShow(subject, pageType = "subjects") {
  // Decide which page to show
  const pageMap = { notes:"notes", books:"books", papers:"papers", videos:"videos", subjects:"subjects" };
  const page = pageMap[pageType] || "subjects";
  showPage(page);

  // After render, click the right filter button
  setTimeout(() => {
    const filterId = { notes:"notesFilter", books:"booksFilter", papers:"papersFilter", videos:"videosFilter", subjects:"page-subjects" }[page];
    if (!filterId) return;
    const btns = document.querySelectorAll(`#${filterId} .filter-btn`);
    btns.forEach(btn => {
      if (btn.textContent === subject) btn.click();
    });
  }, 50);
}

// Close dropdown when clicking outside
document.addEventListener("click", e => {
  const dropdown = document.getElementById("searchDropdown");
  const searchBox = document.querySelector(".nav-search");
  if (!searchBox?.contains(e.target)) {
    dropdown?.classList.remove("open");
  }
});


// ══════════════════════════════════════════════════════════
//  NOTES VIEWER (simple modal-like redirect)
// ══════════════════════════════════════════════════════════
function openNote(id) {
  const note = notes.find(n => n.id === id);
  if (!note) return;
  // In a real app this would open a reader; here we show a browser alert as a placeholder
  alert(`📖 Opening: "${note.title}"\n\nIn a full deployment, this would open the notes PDF or reading view.\n\nSubject: ${note.subject}\nChapter: ${note.chapter}\nLength: ${note.pages}`);
}


// ══════════════════════════════════════════════════════════
//  MOBILE MENU
// ══════════════════════════════════════════════════════════
function toggleMenu() {
  const links = document.getElementById("navLinks");
  const hamburger = document.getElementById("hamburger");
  links.classList.toggle("open");
  hamburger.classList.toggle("open");
}

function closeMenu() {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
}


// ══════════════════════════════════════════════════════════
//  SCROLL EFFECTS
// ══════════════════════════════════════════════════════════
window.addEventListener("scroll", () => {
  const navbar  = document.getElementById("navbar");
  const backTop = document.getElementById("backTop");
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
  if (window.scrollY > 400) backTop.classList.add("visible");
  else backTop.classList.remove("visible");
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// ══════════════════════════════════════════════════════════
//  HELPERS
// ══════════════════════════════════════════════════════════

/** Empty state HTML */
function emptyState(msg) {
  return `
  <div class="empty-state">
    <i class="fas fa-search"></i>
    <h3>Nothing Found</h3>
    <p>${msg}</p>
  </div>`;
}

/** rgba color from hex */
function colorAlpha(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha/100})`;
}

/** Highlight matching text in search results */
function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return escHtml(text);
  return escHtml(text.slice(0, idx)) +
    `<mark style="background:rgba(245,158,11,.35);color:inherit;border-radius:2px">${escHtml(text.slice(idx, idx + query.length))}</mark>` +
    escHtml(text.slice(idx + query.length));
}

/** Escape HTML to prevent XSS */
function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

/** Capitalize first letter */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


// ══════════════════════════════════════════════════════════
//  INIT — Run on page load
// ══════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  renderPage("home");
  console.log("🎓 EduPeak loaded — Happy studying!");
});