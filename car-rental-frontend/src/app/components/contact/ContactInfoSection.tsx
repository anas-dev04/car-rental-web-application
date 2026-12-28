import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export default function ContactInfoSection() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">{t("contact", "infoTitle")}</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{t("contact", "phoneLabel")}</p>
              <p className="text-gray-600">+212 666-571808</p>
              <p className="text-sm text-gray-500">{t("contact", "phoneHours")}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{t("contact", "emailLabel")}</p>
              <p className="text-gray-600">contact@advancedagency.ma</p>
              <p className="text-sm text-gray-500">{t("contact", "emailResponse")}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{t("contact", "addressLabel")}</p>
              <p className="text-gray-600">Agadir Bay, Maroc</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{t("contact", "hoursLabel")}</p>
              <p className="text-gray-600">{t("contact", "hoursWeekday")}</p>
              <p className="text-gray-600">{t("contact", "hoursWeekend")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-3">{t("contact", "immediateHelp")}</h3>
        <p className="mb-4">{t("contact", "assistance247")}</p>
        <button className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          {t("contact", "assistanceBtn")}
        </button>
      </div>
    </div>
  );
}
