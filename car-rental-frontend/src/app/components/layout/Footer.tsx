import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import advancedLogo from "@/imports/LOGO-ADVENCY-oregine.png";
import { useLanguage } from "../../contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <div className="bg-white rounded-lg inline-block px-3 py-2">
                <ImageWithFallback
                  src={advancedLogo}
                  alt="Advanced Agency"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-sm">{t("footer", "tagline")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer", "quickLinks")}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm hover:text-blue-400 transition-colors">{t("footer", "home")}</Link></li>
              <li><Link to="/cars" className="text-sm hover:text-blue-400 transition-colors">{t("footer", "ourCars")}</Link></li>
              <li><Link to="/about" className="text-sm hover:text-blue-400 transition-colors">{t("footer", "about")}</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-blue-400 transition-colors">{t("footer", "contactLink")}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer", "contact")}</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4" /><span>+212 666-571808</span></li>
              <li className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4" /><span>contact@advancedagency.ma</span></li>
              <li className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4" /><span>Agadir Bay</span></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer", "followUs")}</h3>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 Advanced Agency. {t("footer", "rights")}</p>
        </div>
      </div>
    </footer>
  );
}
