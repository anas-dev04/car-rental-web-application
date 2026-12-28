import CarsGrid from "../components/cars/CarsGrid";
import { useLanguage } from "../contexts/LanguageContext";

export default function Cars() {
  const { t } = useLanguage();
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("carsPage", "title")}</h1>
          <p className="text-xl text-gray-600">{t("carsPage", "subtitle")}</p>
        </div>
        <CarsGrid />
      </div>
    </div>
  );
}
