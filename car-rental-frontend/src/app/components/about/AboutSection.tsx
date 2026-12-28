import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useLanguage } from "../../contexts/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">{t("about", "heroTitle")}</h1>
            <p className="text-xl text-gray-600 mb-6">{t("about", "heroSubtitle")}</p>
            <p className="text-gray-700 mb-4">{t("about", "body1")}</p>
            <p className="text-gray-700">{t("about", "body2")}</p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <ImageWithFallback src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80" alt={t("about", "imgAlt")} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
