import { useState } from "react";
import { Facebook, Twitter, Youtube, Instagram, Menu, X, ChevronDown } from "lucide-react";

type Lang = "ES" | "EN";

const copy = {
  ES: {
    nav: [
      "Vitral Institute",
      "Nuestra Ciencia",
      "Soluciones por Industria",
      "Nuestra Gente",
      "Insights",
      "Contacto",
    ],
    solutionsDropdown: ["Salud", "Geomática"],
    heroTitle: "Transformando Conocimiento en Soluciones.",
    quickLinksA: {
      title: "Enlaces Rápidos",
      items: ["Vitral Institute", "Nuestra Ciencia", "Soluciones", "Nuestra Gente"],
    },
    quickLinksB: {
      title: "Recursos",
      items: ["Contacto", "Insights", "Publicaciones", "Investigación"],
    },
    footerCopy: "© Vitral Institute — Ciencia Aplicada y Desarrollo Tecnológico",
  },
  EN: {
    nav: [
      "Vitral Institute",
      "Our Science",
      "Industry Solutions",
      "Our People",
      "Insights",
      "Contact",
    ],
    solutionsDropdown: ["Health", "Geomatics"],
    heroTitle: "Transforming Knowledge into Solutions.",
    quickLinksA: {
      title: "Quick Links",
      items: ["Vitral Institute", "Our Science", "Solutions", "Our People"],
    },
    quickLinksB: { title: "Resources", items: ["Contact", "Insights", "Publications", "Research"] },
    footerCopy: "© Vitral Institute — Applied Science and Technology Development",
  },
} as const;

const SOLUTIONS_INDEX = 2;

export default function Landing() {
  const [lang, setLang] = useState<Lang>("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  const toggleLang = () => setLang((l) => (l === "ES" ? "EN" : "ES"));

  return (
    <div className="min-h-screen text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-carbon-deep text-carbon-foreground border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            <a href="/" className="flex items-center shrink-0">
              <div className="flex flex-col leading-none">
                <span className="text-xl sm:text-2xl font-light tracking-[0.15em] text-white">
                  VITRAL
                </span>
                <span className="text-[10px] sm:text-xs font-light tracking-[0.35em] text-white/70 mt-0.5">
                  INSTITUTE
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8 text-[15px] font-light text-white/90">
              {t.nav.map((item, idx) =>
                idx === SOLUTIONS_INDEX ? (
                  <div key={item} className="relative group">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 transition-colors hover:text-electric focus:outline-none"
                      aria-haspopup="menu"
                    >
                      {item}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    <div
                      role="menu"
                      className="absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto transition-all duration-200"
                    >
                      <div className="min-w-[180px] rounded-md bg-carbon-deep border border-white/10 shadow-2xl py-2">
                        {t.solutionsDropdown.map((opt) => (
                          <a
                            key={opt}
                            href="#"
                            role="menuitem"
                            className="block px-4 py-2 text-sm font-light text-white/85 hover:bg-white/5 hover:text-electric transition-colors"
                          >
                            {opt}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a key={item} href="#" className="transition-colors hover:text-electric">
                    {item}
                  </a>
                ),
              )}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleLang}
                aria-label="Toggle language"
                className="hidden sm:flex items-center rounded border border-white/15 px-1 py-1 text-xs font-semibold"
              >
                <span
                  className={`px-2 py-0.5 rounded ${lang === "ES" ? "bg-electric text-white" : "text-white/60"}`}
                >
                  ES
                </span>
                <span
                  className={`px-2 py-0.5 rounded ${lang === "EN" ? "bg-electric text-white" : "text-white/60"}`}
                >
                  EN
                </span>
              </button>
              <button
                aria-label="Menu"
                onClick={() => setMenuOpen((o) => !o)}
                className="lg:hidden grid h-9 w-9 place-items-center rounded text-white/80 hover:bg-white/10"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="lg:hidden pb-4 flex flex-col gap-1 text-sm font-light">
              {t.nav.map((item, idx) =>
                idx === SOLUTIONS_INDEX ? (
                  <MobileSolutions key={item} label={item} options={t.solutionsDropdown} />
                ) : (
                  <a
                    key={item}
                    href="#"
                    className="px-2 py-2 rounded text-white/90 hover:bg-white/5"
                  >
                    {item}
                  </a>
                ),
              )}
              <button
                onClick={toggleLang}
                className="mt-2 self-start flex items-center rounded border border-white/15 px-1 py-1 text-xs font-semibold"
              >
                <span
                  className={`px-2 py-0.5 rounded ${lang === "ES" ? "bg-electric text-white" : "text-white/60"}`}
                >
                  ES
                </span>
                <span
                  className={`px-2 py-0.5 rounded ${lang === "EN" ? "bg-electric text-white" : "text-white/60"}`}
                >
                  EN
                </span>
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="relative h-[560px] sm:h-[640px] lg:h-[720px] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-carbon-deep/85 via-carbon-deep/55 to-transparent" />
          <div className="relative mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight text-white">
                {t.heroTitle}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-carbon-deep text-carbon-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr_auto] items-start">
            <div>
              <h4 className="text-sm font-semibold text-white mb-5">{t.quickLinksA.title}</h4>
              <ul className="space-y-3 text-sm text-white/70">
                {t.quickLinksA.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-electric transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-5">{t.quickLinksB.title}</h4>
              <ul className="space-y-3 text-sm text-white/70">
                {t.quickLinksB.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-electric transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Youtube, Instagram].map((I, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-full text-white/80 hover:bg-electric hover:text-white transition"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-white/50">{t.footerCopy}</p>
            <button
              onClick={toggleLang}
              className="flex items-center rounded border border-white/15 px-1 py-1 text-xs font-semibold"
            >
              <span
                className={`px-2 py-0.5 rounded ${lang === "ES" ? "bg-electric text-white" : "text-white/60"}`}
              >
                ES
              </span>
              <span
                className={`px-2 py-0.5 rounded ${lang === "EN" ? "bg-electric text-white" : "text-white/60"}`}
              >
                EN
              </span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MobileSolutions({ label, options }: { label: string; options: readonly string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center justify-between px-2 py-2 rounded text-white/90 hover:bg-white/5"
      >
        <span>{label}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-200 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="pl-4 py-1 flex flex-col">
            {options.map((opt) => (
              <a
                key={opt}
                href="#"
                className="px-2 py-2 rounded text-sm text-white/75 hover:bg-white/5 hover:text-electric transition-colors"
              >
                {opt}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
