import { useLanguage } from "../../contexts/LanguageContext";

interface PriceCalculationSectionProps {
  selectedCar: any;
  days: number;
  totalPrice: number;
  reservationData: any;
}

export default function PriceCalculationSection({ selectedCar, days, totalPrice, reservationData }: PriceCalculationSectionProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("res", "summaryTitle")}</h2>

      {selectedCar ? (
        <div>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">{t("res", "stepVehicle")}</h3>
            <p className="text-gray-600">{selectedCar.brand} {selectedCar.model}</p>
            <p className="text-sm text-gray-500">{selectedCar.year}</p>
          </div>

          {reservationData.pickupDate && reservationData.returnDate && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">{t("res", "datesLabel")}</h3>
              <p className="text-sm text-gray-600">{t("res", "departure")} : {reservationData.pickupDate}</p>
              <p className="text-sm text-gray-600">{t("res", "returnLabel")} : {reservationData.returnDate}</p>
            </div>
          )}

          <div className="border-t pt-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">{t("res", "dailyPrice")}</span>
              <span className="font-semibold">{selectedCar.price} DH</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">{t("res", "daysLabel")}</span>
              <span className="font-semibold">{days}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">{t("res", "insurance")}</span>
              <span className="font-semibold">{t("res", "included")}</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-900">{t("res", "total")}</span>
              <span className="text-3xl font-bold text-blue-600">{totalPrice} DH</span>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">{t("res", "noVehicle")}</p>
      )}
    </div>
  );
}
