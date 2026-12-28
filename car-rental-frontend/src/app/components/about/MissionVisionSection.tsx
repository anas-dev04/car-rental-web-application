import { Target, Eye, Award } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export default function MissionVisionSection() {
  const { t } = useLanguage();

  const values = [
    { icon: Target, titleKey: "missionTitle", descKey: "missionDesc" },
    { icon: Eye,    titleKey: "visionTitle",  descKey: "visionDesc" },
    { icon: Award,  titleKey: "valuesTitle",  descKey: "valuesDesc" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t("about", "mvTitle")}</h2>
          <p className="text-xl text-gray-600">{t("about", "mvSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map(({ icon: Icon, titleKey, descKey }, i) => (
            <div key={i} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{t("about", titleKey)}</h3>
              <p className="text-gray-700">{t("about", descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
