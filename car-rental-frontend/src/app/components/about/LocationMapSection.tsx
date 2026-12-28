import { MapPin } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

const locations = [
  { city: "Paris Centre",  address: "123 Avenue des Champs, 75008 Paris" },
  { city: "Paris CDG",     address: "Aéroport Charles de Gaulle, Terminal 2E" },
  { city: "Lyon",          address: "45 Rue de la Part-Dieu, 69003 Lyon" },
  { city: "Marseille",     address: "78 Quai du Vieux Port, 13001 Marseille" },
  { city: "Nice",          address: "22 Promenade des Anglais, 06000 Nice" },
  { city: "Toulouse",      address: "15 Place du Capitole, 31000 Toulouse" },
];

export default function LocationMapSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t("about", "locTitle")}</h2>
          <p className="text-xl text-gray-600">{t("about", "locSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {locations.map((loc, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{loc.city}</h3>
                  <p className="text-gray-600 text-sm">{loc.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center">
          <p className="text-gray-600">{t("about", "mapPlaceholder")}</p>
        </div>
      </div>
    </section>
  );
}
