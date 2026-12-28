import { Link, useLocation } from "react-router";
import { Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import advancedLogo from "@/imports/LOGO-ADVENCY-oregine.png";

const NAV_KEYS = [
  { path: "/",        section: "nav", key: "home" },
  { path: "/cars",    section: "nav", key: "cars" },
  { path: "/about",   section: "nav", key: "about" },
  { path: "/contact", section: "nav", key: "contact" },
];

const LANGUAGES = [
  { code: "fr" as const, name: "Français" },
  { code: "en" as const, name: "English" },
  { code: "ar" as const, name: "العربية" },
];

export default function Header() {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <ImageWithFallback src={advancedLogo} alt="Advanced Agency" className="h-24 w-auto object-contain" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_KEYS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {t(link.section, link.key)}
              </Link>
            ))}
          </nav>

          {/* Language selector */}
          <div className="relative">
            <button
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(!open)}
              onBlur={() => setTimeout(() => setOpen(false), 200)}
            >
              <Globe className="w-4 h-4" />
              <span>{LANGUAGES.find((l) => l.code === language)?.name}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code); setOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      language === lang.code ? "text-blue-600 font-semibold bg-blue-50" : "text-gray-700"
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
