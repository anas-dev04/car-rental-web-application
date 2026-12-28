import { useState, useMemo } from "react";
import { useLocation } from "react-router";
import CarSelectionGrid from "../components/reservation/CarSelectionGrid";
import PriceCalculationSection from "../components/reservation/PriceCalculationSection";
import ClientInformationForm from "../components/reservation/ClientInformationForm";
import ReservationConfirmation from "../components/reservation/ReservationConfirmation";
import SuccessMessageScreen from "../components/reservation/SuccessMessageScreen";
import { useLanguage } from "../contexts/LanguageContext";
import { createReservation } from "../api/api";

function generateReservationNumber() {
  const prefix = "AA";
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${ts}-${rand}`;
}

export default function Reservation() {
  const location = useLocation();
  const { t } = useLanguage();

  const [step, setStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState(location.state?.selectedCar || null);
  const [reservationData] = useState({
    pickupDate: location.state?.pickupDate || "",
    returnDate: location.state?.returnDate || "",
    pickupTime: location.state?.pickupTime || "",
    returnTime: location.state?.returnTime || "",
    departureAgency: location.state?.departureAgency || "",
    returnAgency: location.state?.returnAgency || "",
  });
  const [clientInfo, setClientInfo] = useState<any>({});
  const reservationNumber = useMemo(() => generateReservationNumber(), []);

  const calculateDays = () => {
    if (!reservationData.pickupDate || !reservationData.returnDate) return 1;
    const pickup = new Date(reservationData.pickupDate);
    const ret = new Date(reservationData.returnDate);
    const days = Math.ceil((ret.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  };

  const days = calculateDays();
  const totalPrice = selectedCar ? selectedCar.price * days : 0;
  const handleConfirmReservation = async () => {
  try {
    const data = await createReservation({
      pickup_agency: reservationData.departureAgency,
      return_agency: reservationData.returnAgency,

      pickup_date: reservationData.pickupDate,
      pickup_time: reservationData.pickupTime,

      return_date: reservationData.returnDate,
      return_time: reservationData.returnTime,

      car_name: selectedCar
        ? `${selectedCar.brand} ${selectedCar.model}`
        : "",

      price_per_day: selectedCar?.price || 0,
      total_days: days,
      total_amount: totalPrice,

      full_name: clientInfo.fullName,
      email: clientInfo.email,
      phone: clientInfo.phone,
      identity_number: clientInfo.idNumber,
      address: clientInfo.address,
    });

    console.log("Reservation créée:", data);

    setStep(4);
  } catch (error) {
    console.error("Erreur réservation:", error);
  }
};

  const stepLabels = [t("res", "stepVehicle"), t("res", "stepInfo"), t("res", "stepConfirm")];

  if (step === 4) {
    return (
      <SuccessMessageScreen
        reservationData={reservationData}
        selectedCar={selectedCar}
        clientInfo={clientInfo}
        totalPrice={totalPrice}
        days={days}
      />
    );
  }

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("res", "pageTitle")}</h1>
          <p className="text-xl text-gray-600">{t("res", "pageSubtitle")}</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step >= s ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"}`}>
                  {s}
                </div>
                <span className={`text-xs mt-1 font-medium ${step >= s ? "text-blue-600" : "text-gray-400"}`}>
                  {stepLabels[s - 1]}
                </span>
              </div>
              {s < 3 && <div className={`w-24 h-1 mb-5 ${step > s ? "bg-blue-600" : "bg-gray-300"}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && !selectedCar && (
              <CarSelectionGrid onSelectCar={(car) => { setSelectedCar(car); setStep(2); }} />
            )}
            {step === 1 && selectedCar && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold mb-4">{t("res", "selectedCar")}</h2>
                <p className="text-gray-600 mb-4">{selectedCar.brand} {selectedCar.model}</p>
                <button onClick={() => setStep(2)} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
                  {t("res", "continueBtn")}
                </button>
              </div>
            )}
            {step === 2 && (
              <ClientInformationForm onSubmit={(info) => { setClientInfo(info); setStep(3); }} onBack={() => setStep(1)} />
            )}
            {step === 3 && (
              <ReservationConfirmation
                clientInfo={clientInfo}
                selectedCar={selectedCar}
                reservationData={reservationData}
                days={days}
                totalPrice={totalPrice}
                reservationNumber={reservationNumber}
                onBack={() => setStep(2)}
                onConfirm={handleConfirmReservation}
              />
            )}
          </div>
          <div className="lg:col-span-1">
            <PriceCalculationSection selectedCar={selectedCar} days={days} totalPrice={totalPrice} reservationData={reservationData} />
          </div>
        </div>
      </div>
    </div>
  );
}
