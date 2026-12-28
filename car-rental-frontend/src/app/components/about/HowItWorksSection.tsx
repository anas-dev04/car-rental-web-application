import { Search, CheckCircle, Car, Key } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export default function HowItWorksSection() {
  const { t } = useLanguage();

  const steps = [
    { icon: Search,       titleKey: "step1Title", descKey: "step1Desc" },
    { icon: CheckCircle,  titleKey: "step2Title", descKey: "step2Desc" },
    { icon: Car,          titleKey: "step3Title", descKey: "step3Desc" },
    { icon: Key,          titleKey: "step4Title", descKey: "step4Desc" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t("about", "howTitle")}</h2>
          <p className="text-xl text-gray-600">{t("about", "howSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ icon: Icon, titleKey, descKey }, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-3 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">{index + 1}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t("about", titleKey)}</h3>
              <p className="text-gray-600">{t("about", descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
