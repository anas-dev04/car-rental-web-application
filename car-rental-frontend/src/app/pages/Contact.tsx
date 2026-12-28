import ContactForm from "../components/contact/ContactForm";
import ContactInfoSection from "../components/contact/ContactInfoSection";
import MapSection from "../components/contact/MapSection";
import { useLanguage } from "../contexts/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <div>
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("contact", "pageTitle")}</h1>
            <p className="text-xl text-gray-600">{t("contact", "pageSubtitle")}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2"><ContactForm /></div>
            <div><ContactInfoSection /></div>
          </div>
        </div>
      </div>
      <MapSection />
    </div>
  );
}
