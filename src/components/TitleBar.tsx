import { Moon, Sun, Github, Globe } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";

const NAV_ITEMS = [
  { id: "about", en: "About", zh: "关于" },
  { id: "education", en: "Education", zh: "教育" },
  { id: "research", en: "Research", zh: "研究" },
  { id: "publications", en: "Publications", zh: "论文" },
];

export function TitleBar() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgb(3,2,19)] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <h1 className="text-xl sm:text-2xl font-bold leading-none text-white -translate-y-[1.5px]">
            June Drinleng
          </h1>
          <nav className="hidden sm:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="h-9 px-2.5 md:px-3 inline-flex items-center justify-center text-sm font-semibold leading-none tracking-wide uppercase text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 rounded"
              >
                <span
                  className={
                    language === "en" ? "translate-y-[0.5px]" : undefined
                  }
                >
                  {language === "en" ? item.en : item.zh}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="h-9 px-2.5 hover:opacity-80 transition-opacity duration-200 inline-flex items-center justify-center gap-1.5 text-white leading-none"
            aria-label="Toggle language"
          >
            <Globe size={20} className="shrink-0" />
            <span className="text-sm font-semibold leading-none translate-y-[0.5px] hidden sm:inline">
              {language.toUpperCase()}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="h-9 w-9 hover:opacity-80 transition-opacity duration-200 inline-flex items-center justify-center text-white"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* GitHub Link */}
          <a
            href="https://github.com/JuneDrinleng"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 w-9 hover:opacity-80 transition-opacity duration-200 inline-flex items-center justify-center text-white"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
