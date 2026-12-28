import { CheckCircle } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../../contexts/LanguageContext";

interface SuccessMessageScreenProps {
  reservationData: any; selectedCar: any; clientInfo: any; totalPrice: number; days: number;
}

export default function SuccessMessageScreen({ reservationData, selectedCar, clientInfo, totalPrice, days }: SuccessMessageScreenProps) {
  const { t } = useLanguage();
  const reservationNumber = Math.floor(Math.random() * 1000000).toString().padStart(6, "0");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="max-w-2xl w-full mx-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}>
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("res", "successTitle")}</h1>
          <p className="text-xl text-gray-600 mb-8">{t("res", "successSubtitle")}</p>

          <div className="bg-blue-50 rounded-xl p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">{t("res", "resNumberLabel")}</p>
            <p className="text-3xl font-bold text-blue-600">#{reservationNumber}</p>
          </div>

          <div className="text-left space-y-4 mb-8">
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">{t("res", "vehicleLabel")}</h3>
              <p className="text-gray-600">{selectedCar?.brand} {selectedCar?.model}</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">{t("res", "clientLabel")}</h3>
              <p className="text-gray-600">{clientInfo?.fullName}</p>
              <p className="text-sm text-gray-500">{clientInfo?.email}</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">{t("res", "periodLabel")}</h3>
              <p className="text-gray-600">{t("res", "from")} {reservationData?.pickupDate} {t("res", "to")} {reservationData?.returnDate}</p>
              <p className="text-sm text-gray-500">{days} {days > 1 ? t("res", "days") : t("res", "day")}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t("res", "total")}</h3>
              <p className="text-3xl font-bold text-blue-600">{totalPrice}€</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-700">
              {t("res", "emailSent")} <strong>{clientInfo?.email}</strong> {t("res", "emailSentSuffix")}
            </p>
          </div>

          <div className="flex gap-4">
            <Link to="/" className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center">
              {t("res", "homeBtn")}
            </Link>
            <Link to="/cars" className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center">
              {t("res", "rentAgainBtn")}
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
