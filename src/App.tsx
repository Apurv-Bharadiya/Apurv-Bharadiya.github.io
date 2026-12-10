import { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  ArrowUpRight,
  Copy,
  Check,
  Quote,
  Printer,
  ArrowUp,
  MapPin,
  Terminal,
  BookOpen,
} from 'lucide-react';
import {
  PLATE_META,
  PERSON,
  DOMAIN_CARDS,
  FIELD_NOTES,
  PORTFOLIO_ITEMS,
  RESUME_PLACES,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  RESEARCH_PUBLICATIONS,
  BIBTEX,
  type TabId,
  type PortfolioItem,
  type ResumePlace,
} from './data/content';
import { TopographicBg } from './components/TopographicBg';
import { HydroMethodBench } from './components/HydroMethodBench';
import { FloodCompareVisual } from './components/FloodCompareVisual';
import { ItemIcon } from './components/ItemIcon';
import { ProjectDrawer } from './components/ProjectDrawer';
import { GujaratResumeMap } from './components/GujaratResumeMap';
import { ContactSection } from './components/ContactSection';

function getInitialTab(): TabId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'portfolio' || hash === 'resume' || hash === 'research') {
    return hash;
  }
  return 'home';
}

function getInitialTheme(): boolean {
  try {
    const saved = window.localStorage.getItem('apurv-theme');
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // ignore storage errors
  }
  return true; // AMOLED Black default
}

const DOMAIN_ACCENTS = {
  cyan: {
    border: 'border-cyan-500/30 hover:border-cyan-500/70',
    badge: 'text-cyan-700 dark:text-cyan-400',
    bar: 'bg-cyan-500',
  },
  emerald: {
    border: 'border-emerald-500/30 hover:border-emerald-500/70',
    badge: 'text-emerald-700 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
  indigo: {
    border: 'border-indigo-500/30 hover:border-indigo-500/70',
    badge: 'text-indigo-700 dark:text-indigo-400',
    bar: 'bg-indigo-500',
  },
  amber: {
    border: 'border-amber-500/30 hover:border-amber-500/70',
    badge: 'text-amber-700 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
};

export default function App() {
  const [dark, setDark] = useState<boolean>(getInitialTheme);
  const [tab, setTab] = useState<TabId>(getInitialTab);
  const [filter, setFilter] = useState<'all' | 'water' | 'gis' | 'field'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [citeKey, setCiteKey] = useState<string | null>(null);
  const [copiedPip, setCopiedPip] = useState(false);
  const [copiedBib, setCopiedBib] = useState(false);
  const [activePlace, setActivePlace] = useState<ResumePlace>(RESUME_PLACES[0]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('apurv-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  useEffect(() => {
    const onHashChange = () => {
      setTab(getInitialTab());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCiteKey(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (next: TabId) => {
    setTab(next);
    window.location.hash = next === 'home' ? '' : next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    if (tab !== 'home') {
      setTab('home');
      window.location.hash = '';
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyPip = () => {
    navigator.clipboard.writeText('pip install hydroras-kit');
    setCopiedPip(true);
    setTimeout(() => setCopiedPip(false), 2000);
  };

  const copyBibtex = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedBib(true);
    setTimeout(() => setCopiedBib(false), 2000);
  };

  const plate = PLATE_META[tab];
  const filteredPortfolio =
    filter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((i) => i.categories.includes(filter));

  const featuredCards = PORTFOLIO_ITEMS.slice(1, 5);

  return (
    <div className="relative isolate min-h-screen bg-[#f7f7f5] text-[#141413] transition-colors duration-300 dark:bg-[#000000] dark:text-[#f4f4f5]">
      <TopographicBg dark={dark} />

      {/* Top Sticky Geographic Plate Bar */}
      <div className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[#f7f7f5]/90 backdrop-blur-md dark:border-zinc-900 dark:bg-black/90 no-print">
        <div className="border-b border-zinc-200/70 bg-zinc-950 text-zinc-300 dark:border-zinc-900 dark:bg-[#050505]">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-6 py-1.5 sm:px-10 lg:px-14 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-amber-400 font-medium">{plate.plateLabel}</span>
              <span className="text-zinc-100">{plate.place}</span>
              <span className="text-cyan-400">
                {plate.lat} · {plate.lon}
              </span>
              <span className="hidden md:inline text-zinc-500">{plate.datum}</span>
            </div>
            <div className="hidden sm:block text-emerald-400/90">{plate.rightNote}</div>
          </div>
        </div>

        {/* Main Header with Enlarged Logo */}
        <header className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex items-center gap-3.5 text-left"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-lg border border-zinc-300 bg-black p-1 shadow-xs transition group-hover:border-cyan-500 dark:border-zinc-800"
            >
              <path
                d="M4 12C9 7 14 17 19 12C23 8 28 14 32 11"
                stroke="#F59E0B"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M4 20.5C9 20.5 11.5 11 18 11C24.5 11 27 20.5 32 20.5"
                stroke="#06B6D4"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M4 26.5C10.5 26.5 13 19.5 18 19.5C23 19.5 25.5 26.5 32 26.5"
                stroke="#10B981"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <span className="block text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-none">
                {PERSON.name}
              </span>
              <span className="mt-1 hidden sm:block font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Water Resources · Remote Sensing &amp; GIS
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2">
            {(
              [
                ['home', 'Home'],
                ['portfolio', 'Portfolio'],
                ['resume', 'Résumé'],
                ['research', 'Research & DOIs'],
              ] as [TabId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`rounded-lg px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
                  tab === id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black'
                    : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark and light theme"
              className="ml-1 rounded-lg border border-zinc-300 p-2 text-zinc-700 transition hover:bg-zinc-200 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-black dark:hover:bg-cyan-400"
            >
              Contact Me
            </button>
          </nav>
        </header>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10">
        {tab === 'home' && (
          <div className="view-enter">
            {/* Full-Width Edge-to-Edge Hero Banner with Technical GIS Grid Overlay */}
            <section className="gis-grid-surface border-b border-zinc-200/80 dark:border-zinc-900">
              <div className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left Hero Copy */}
                  <div className="lg:col-span-7">
                    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-medium text-cyan-800 dark:text-cyan-300">
                      <span>M.E. Water Resources Engineering · LDCE Ahmedabad</span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-emerald-700 dark:text-emerald-400">IIT Gandhinagar Visiting Alum</span>
                    </div>

                    <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
                      Flood hydraulics,{' '}
                      <span className="text-cyan-600 dark:text-cyan-400">Earth observation</span>, &amp;{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">open GIS tools</span>.
                    </h1>

                    <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {PERSON.heroBio}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigate('portfolio')}
                        className="rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-black"
                      >
                        Explore Portfolio
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('resume')}
                        className="rounded-lg border border-zinc-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-cyan-500 dark:border-zinc-700 dark:bg-zinc-950/80 dark:text-zinc-100 dark:hover:border-cyan-400"
                      >
                        Interactive Résumé
                      </button>
                      <button
                        type="button"
                        onClick={copyPip}
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-100/90 px-3.5 py-2.5 font-mono text-xs text-zinc-800 transition hover:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-emerald-300"
                      >
                        <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>$ pip install hydroras-kit</span>
                        {copiedPip ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 opacity-70" />
                        )}
                      </button>
                    </div>

                    {/* Quick Verified Metrics Strip */}
                    <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80">
                      {[
                        { val: '2 PyPI', label: 'hydroras & hydroidf', color: 'text-cyan-600 dark:text-cyan-400' },
                        { val: '7 DOIs', label: 'Zenodo & ORCID', color: 'text-indigo-600 dark:text-indigo-400' },
                        { val: '4 Apps', label: 'Live GEE & WebGL', color: 'text-emerald-600 dark:text-emerald-400' },
                        { val: '5,000+ m²', label: 'GPR Field Surveys', color: 'text-amber-600 dark:text-amber-400' },
                      ].map((stat) => (
                        <div key={stat.label}>
                          <div className={`font-mono text-lg sm:text-xl font-bold ${stat.color}`}>
                            {stat.val}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Hero Interactive Hydro-Spatial Method Bench */}
                  <div className="lg:col-span-5">
                    <HydroMethodBench />
                  </div>
                </div>
              </div>
            </section>

            {/* Wider Content Sections */}
            <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14">
              {/* SECTION 1: Selected Engineering Work */}
              <section>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                      01 · Selected Work
                    </div>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                      Featured Flood, Satellite &amp; Hydraulic Tools
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('portfolio')}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-700 hover:underline dark:text-cyan-400"
                  >
                    View all 9 projects <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Featured Hero Card: HydroEarth-Explorer with Before/After Slider */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-zinc-200 bg-white/80 p-6 sm:p-8 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
                  <div className="lg:col-span-7">
                    <FloodCompareVisual />
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <div className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      Google Earth Engine · Sentinel-1 SAR &amp; Sentinel-2 · 2026
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(PORTFOLIO_ITEMS[0])}
                        className="text-left hover:text-cyan-600 dark:hover:text-cyan-400 transition"
                      >
                        HydroEarth-Explorer
                      </button>
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {PORTFOLIO_ITEMS[0].summary} Combines C-band radar change detection with NDWI optical validation and SRTM 30 m terrain masking directly in the browser.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['Sentinel-1 SAR', 'Sentinel-2 NDWI', 'SRTM 30m', 'Cloud GEE'].map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-800 dark:text-emerald-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href={PORTFOLIO_ITEMS[0].linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-black"
                      >
                        Launch live app <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(PORTFOLIO_ITEMS[0])}
                        className="text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-cyan-600 dark:text-zinc-300 dark:hover:text-cyan-400"
                      >
                        Read case study
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2x2 Grid of Featured Engineering Tools */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {featuredCards.map((item) => (
                    <div
                      key={item.id}
                      className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white/80 p-6 transition hover:border-cyan-500/60 dark:border-zinc-800 dark:bg-zinc-950/80"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <ItemIcon type={item.iconType} accent={item.accent} />
                            <div>
                              <div className="font-mono text-[11px] text-zinc-500">
                                {item.locationDate}
                              </div>
                              <h3 className="text-lg font-bold tracking-tight">
                                <button
                                  type="button"
                                  onClick={() => setSelectedItem(item)}
                                  className="text-left group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition"
                                >
                                  {item.title}
                                </button>
                              </h3>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="rounded-md border border-zinc-300 px-2.5 py-1 font-mono text-[11px] text-zinc-600 transition hover:border-cyan-500 hover:text-cyan-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-cyan-300"
                          >
                            Details
                          </button>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                        <span className="font-mono text-[11px] text-zinc-500">{item.tools}</span>
                        <div className="flex items-center gap-3 text-xs font-semibold">
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-cyan-700 hover:underline dark:text-cyan-400"
                          >
                            {item.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          {item.citeKey && (
                            <button
                              type="button"
                              onClick={() => setCiteKey(item.citeKey!)}
                              className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                              Cite
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 2: Water Resources & Remote Sensing / GIS Domain Cards */}
              <section className="mt-24">
                <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    02 · Engineering Domains &amp; Toolkit
                  </div>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                    Water Resources, Remote Sensing &amp; GIS Capabilities
                  </h2>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                  {DOMAIN_CARDS.map((card) => {
                    const style = DOMAIN_ACCENTS[card.accent];
                    return (
                      <div
                        key={card.id}
                        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white/85 p-6 transition backdrop-blur-sm dark:bg-zinc-950/85 ${style.border}`}
                      >
                        <div className={`absolute top-0 inset-x-0 h-1 ${style.bar}`} />
                        <div>
                          <div className={`font-mono text-[11px] font-semibold tracking-wider ${style.badge}`}>
                            {card.code}
                          </div>
                          <h3 className="mt-2.5 text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                          <div className="font-mono text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                            {card.metrics}
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {card.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* SECTION 3: Interactive Gujarat Basin & Fieldwork Map */}
              <section className="mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      03 · Spatial Footprint
                    </div>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                      Gujarat Basin, Academic &amp; Fieldwork Map
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    Click any station to fly &amp; inspect details
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8">
                    <GujaratResumeMap
                      dark={dark}
                      activePlaceId={activePlace.id}
                      onSelectPlace={setActivePlace}
                      heightClass="h-[420px]"
                    />
                  </div>
                  <div className="lg:col-span-4 space-y-2.5">
                    {RESUME_PLACES.map((place) => {
                      const isSelected = activePlace.id === place.id;
                      return (
                        <button
                          key={place.id}
                          type="button"
                          onClick={() => setActivePlace(place)}
                          className={`w-full rounded-xl border p-4 text-left transition ${
                            isSelected
                              ? 'border-cyan-500 bg-cyan-500/10 dark:bg-cyan-500/10'
                              : 'border-zinc-200 bg-white/80 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-zinc-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-sm text-zinc-950 dark:text-white">
                              <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                              {place.name}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-500">
                              {place.period}
                            </span>
                          </div>
                          <div className="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                            {place.role}
                          </div>
                          {isSelected && (
                            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                              {place.detail}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* SECTION 4: Field & Site Notes Log */}
              <section className="mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      04 · Field &amp; Site Notes
                    </div>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                      Hands-On GPR, High-Rise QC &amp; Campus Experience
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('resume')}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-amber-700 hover:underline dark:text-amber-400"
                  >
                    Full Résumé timeline <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {FIELD_NOTES.map((note) => {
                    const accentText =
                      note.accent === 'amber'
                        ? 'text-amber-700 dark:text-amber-400 border-amber-500/35 bg-amber-500/10'
                        : note.accent === 'cyan'
                          ? 'text-cyan-700 dark:text-cyan-400 border-cyan-500/35 bg-cyan-500/10'
                          : 'text-emerald-700 dark:text-emerald-400 border-emerald-500/35 bg-emerald-500/10';
                    return (
                      <article
                        key={note.id}
                        className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white/85 p-6 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/85"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${accentText}`}
                            >
                              {note.tag}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-500">
                              {note.period}
                            </span>
                          </div>
                          <h3 className="mt-3 text-lg font-bold tracking-tight">{note.title}</h3>
                          <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                            {note.org} · {note.location}
                          </div>
                          <div className="mt-3 rounded-lg bg-zinc-100 px-3 py-2 font-mono text-xs font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-200">
                            {note.highlight}
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {note.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                          {note.deliverables.map((d) => (
                            <span
                              key={d}
                              className="rounded border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* SECTION 5: Open-Source & Research DOIs Showcase */}
              <section className="mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                      05 · Open Science &amp; Citable Output
                    </div>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                      PyPI Package &amp; Zenodo / ORCID Indexed DOIs
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('research')}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    Open full Research archive <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RESEARCH_PUBLICATIONS.map((pub) => (
                    <div
                      key={pub.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white/85 p-5 transition hover:border-indigo-500/60 dark:border-zinc-800 dark:bg-zinc-950/85"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                            {pub.type}
                          </span>
                          <span className="text-zinc-500">{pub.year}</span>
                        </div>
                        <h3 className="mt-2 text-base font-bold leading-snug">{pub.title}</h3>
                        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{pub.venue}</p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800/80">
                        <a
                          href={pub.doiUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs text-cyan-700 hover:underline dark:text-cyan-400"
                        >
                          DOI: {pub.doi}
                        </a>
                        <div className="flex items-center gap-3">
                          <a
                            href={pub.extraUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:text-cyan-600 dark:text-zinc-300 dark:hover:text-cyan-400"
                          >
                            {pub.extraLabel} <ArrowUpRight className="h-3 w-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setCiteKey(pub.citeKey)}
                            className="inline-flex items-center gap-1 rounded border border-indigo-500/35 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-700 hover:bg-indigo-500/20 dark:text-indigo-300"
                          >
                            <Quote className="h-3 w-3" />
                            BibTeX
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 6: Split Contact Me Section (Above Bottom Banner) */}
              <ContactSection onOpenResume={() => navigate('resume')} />
            </div>
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {tab === 'portfolio' && (
          <div className="view-enter mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-zinc-200 pb-6 dark:border-zinc-800">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Engineering Portfolio
                </div>
                <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Water Resources, GIS &amp; Field Projects
                </h1>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  Click any project title to open its full Problem → Method → Outcome engineering breakdown.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['all', 'All (9)'],
                    ['water', 'Water & Hydraulics'],
                    ['gis', 'Remote Sensing & GIS'],
                    ['field', 'Field & Structural'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition ${
                      filter === key
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                        : 'border-zinc-300 text-zinc-600 hover:border-zinc-500 dark:border-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPortfolio.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white/85 p-6 transition hover:border-cyan-500/60 dark:border-zinc-800 dark:bg-zinc-950/85"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <ItemIcon type={item.iconType} accent={item.accent} />
                        <div>
                          <div className="font-mono text-[11px] text-zinc-500">
                            {item.locationDate}
                          </div>
                          <h2 className="text-lg font-bold tracking-tight">
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className="text-left group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition"
                            >
                              {item.title}
                            </button>
                          </h2>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="rounded-md border border-zinc-300 px-2.5 py-1 font-mono text-[11px] text-zinc-600 transition hover:border-cyan-500 dark:border-zinc-800 dark:text-zinc-400"
                      >
                        Case study
                      </button>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                    <span className="font-mono text-[11px] text-zinc-500">{item.tools}</span>
                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-700 hover:underline dark:text-cyan-400"
                      >
                        {item.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {item.secondaryUrl && item.secondaryLabel && (
                        <a
                          href={item.secondaryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-zinc-600 hover:underline dark:text-zinc-400"
                        >
                          {item.secondaryLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RÉSUMÉ TAB */}
        {tab === 'resume' && (
          <div className="view-enter mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Curriculum Vitae
                </div>
                <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {PERSON.name}
                </h1>
                <p className="mt-2 max-w-3xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  {PERSON.resumeSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-black"
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left 7 Columns: Experience, Education, Certifications */}
              <div className="lg:col-span-7 space-y-10">
                <section>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                    Experience
                  </h2>
                  <div className="mt-4 space-y-6">
                    {EXPERIENCE.map((exp) => (
                      <div
                        key={exp.role + exp.org}
                        className="rounded-xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-zinc-950/80"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold">{exp.role}</h3>
                          <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                          {exp.org} · {exp.location}
                        </div>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                          {exp.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Education
                  </h2>
                  <div className="mt-4 space-y-4">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded-xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-zinc-950/80"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold">{edu.degree}</h3>
                          <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          {edu.school}
                        </div>
                        <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400">{edu.note}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    Memberships &amp; Certifications
                  </h2>
                  <ul className="mt-4 space-y-2 rounded-xl border border-zinc-200 bg-white/80 p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Right 5 Columns: Interactive Map + Quick Station List */}
              <div className="lg:col-span-5 space-y-4 no-print">
                <GujaratResumeMap
                  dark={dark}
                  activePlaceId={activePlace.id}
                  onSelectPlace={setActivePlace}
                  heightClass="h-[360px]"
                />
                <div className="rounded-xl border border-zinc-200 bg-white/85 p-5 dark:border-zinc-800 dark:bg-zinc-950/85">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-base">{activePlace.name}</span>
                    <span className="font-mono text-xs text-zinc-500">{activePlace.period}</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">
                    {activePlace.role}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activePlace.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RESEARCH & DOIs TAB */}
        {tab === 'research' && (
          <div className="view-enter mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14">
            <div className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
              <div className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Open Science &amp; Publications
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Research Notes, Software &amp; Zenodo DOIs
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                All public software releases and technical notes are archived on Zenodo and synchronized with ORCID, Google Scholar, and ResearchGate.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'ORCID: 0009-0009-1556-0899', url: PERSON.links.orcid },
                  { label: 'Google Scholar', url: PERSON.links.scholar },
                  { label: 'ResearchGate', url: PERSON.links.researchgate },
                  { label: 'PyPI hydroras-kit', url: PERSON.links.pypi },
                  { label: 'PyPI hydroidf-extreme', url: PERSON.links.pypiIdf },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs font-medium text-indigo-700 hover:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {RESEARCH_PUBLICATIONS.map((pub) => (
                <div
                  key={pub.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white/85 p-6 dark:border-zinc-800 dark:bg-zinc-950/85"
                >
                  <div>
                    <div className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      {pub.type} · {pub.year}
                    </div>
                    <h2 className="mt-1 text-lg font-bold">{pub.title}</h2>
                    <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{pub.venue}</div>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-mono text-xs text-cyan-700 hover:underline dark:text-cyan-400"
                    >
                      https://doi.org/{pub.doi}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <a
                      href={pub.extraUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-cyan-500 dark:border-zinc-700 dark:text-zinc-200"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {pub.extraLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() => setCiteKey(pub.citeKey)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-indigo-500"
                    >
                      <Quote className="h-3.5 w-3.5" />
                      BibTeX
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* FULL-WIDTH DETAILED EDITORIAL BOTTOM BANNER (FOOTER) */}
      <footer className="relative z-10 mt-20 border-t border-zinc-200 bg-zinc-100/90 gis-grid-surface dark:border-zinc-900 dark:bg-[#040608] no-print">
        <div className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Col 1: Brand Lockup & Coordinates */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="h-9 w-9 rounded-lg border border-zinc-300 bg-black p-1 dark:border-zinc-800"
                >
                  <path d="M4 12C9 7 14 17 19 12C23 8 28 14 32 11" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M4 20.5C9 20.5 11.5 11 18 11C24.5 11 27 20.5 32 20.5" stroke="#06B6D4" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M4 26.5C10.5 26.5 13 19.5 18 19.5C23 19.5 25.5 26.5 32 26.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <div>
                  <div className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                    {PERSON.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Water Resources · RS &amp; GIS
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                M.E. Water Resources Engineering student at L.D. College of Engineering, Ahmedabad. Building reproducible flood models, satellite Earth observation apps, and open-source Python tools.
              </p>
              <div className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                23.0225° N, 72.5714° E · EPSG:4326 · Gujarat, India
              </div>
              <button
                type="button"
                onClick={copyPip}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs text-zinc-800 transition hover:border-emerald-500 dark:border-zinc-800 dark:bg-black dark:text-emerald-300"
              >
                <span>$ pip install hydroras-kit</span>
                {copiedPip ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Col 2: Navigation */}
            <div className="lg:col-span-2">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
                Navigation
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                {(
                  [
                    ['home', 'Home'],
                    ['portfolio', 'Portfolio'],
                    ['resume', 'Résumé'],
                    ['research', 'Research & DOIs'],
                  ] as [TabId, string][]
                ).map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => navigate(id)}
                      className="hover:text-cyan-600 dark:hover:text-cyan-400 transition"
                    >
                      {label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="hover:text-cyan-600 dark:hover:text-cyan-400 transition"
                  >
                    Contact Me
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Live Engineering Tools */}
            <div className="lg:col-span-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
                Live Tools &amp; Apps
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                {[
                  { label: 'HydroIDF-Extreme (Web + PyPI)', url: 'https://apurv-bharadiya.github.io/HydroIDF-Extreme/' },
                  { label: 'HydroEarth-Explorer (GEE)', url: 'https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer' },
                  { label: 'HydroRAS-Kit (PyPI v1.0.1)', url: 'https://pypi.org/project/hydroras-kit/' },
                  { label: 'HydroRunoff-Lab (NRCS TR-55)', url: 'https://apurv-bharadiya.github.io/HydroRunoff-Lab/' },
                  { label: 'HydraLab-3D (WebGL Flume)', url: 'https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/' },
                ].map((tool) => (
                  <li key={tool.label}>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                    >
                      {tool.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Academic & Code Profiles */}
            <div className="lg:col-span-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
                Academic &amp; Code
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                {[
                  { label: 'GitHub (@Apurv-Bharadiya)', url: PERSON.links.github },
                  { label: 'LinkedIn Profile', url: PERSON.links.linkedin },
                  { label: 'ORCID (0009-0009-1556-0899)', url: PERSON.links.orcid },
                  { label: 'Google Scholar', url: PERSON.links.scholar },
                  { label: 'ResearchGate', url: PERSON.links.researchgate },
                ].map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      {profile.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Metadata & Back to Top Bar */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 font-mono text-xs text-zinc-500 dark:border-zinc-900">
            <div>
              © {new Date().getFullYear()} {PERSON.name} · Open-Source Water Resources &amp; Geospatial Portfolio
            </div>
            <div className="flex items-center gap-4">
              <span>{dark ? 'Theme: AMOLED Black' : 'Theme: Light Paper'}</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-300 px-2.5 py-1 text-zinc-700 transition hover:border-cyan-500 hover:text-cyan-700 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-cyan-400"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Top
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Case-Study Slide-Over Drawer */}
      <ProjectDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onCite={(key) => setCiteKey(key)}
      />

      {/* BibTeX Citation Modal */}
      {citeKey && BIBTEX[citeKey] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-xl border border-zinc-300 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  BibTeX Citation
                </div>
                <h3 className="text-base font-bold">{BIBTEX[citeKey].title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setCiteKey(null)}
                className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs dark:border-zinc-800"
              >
                Esc
              </button>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-black dark:text-zinc-200">
              {BIBTEX[citeKey].code}
            </pre>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => copyBibtex(BIBTEX[citeKey].code)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                {copiedBib ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedBib ? 'Copied BibTeX' : 'Copy BibTeX'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
