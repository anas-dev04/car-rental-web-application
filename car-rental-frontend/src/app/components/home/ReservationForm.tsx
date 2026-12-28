import { useState } from "react";
import { useNavigate } from "react-router";
import { MapPin, Calendar, Clock } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

interface AgencyHours { open: number; close: number; }

const agencies: { name: string; hours: AgencyHours }[] = [
  { name: "Paris Centre",         hours: { open: 8,  close: 18 } },
  { name: "Paris Aéroport CDG",   hours: { open: 6,  close: 22 } },
  { name: "Lyon Part-Dieu",       hours: { open: 8,  close: 19 } },
  { name: "Marseille Vieux Port", hours: { open: 9,  close: 18 } },
  { name: "Nice Promenade",       hours: { open: 9,  close: 19 } },
];

function getTimeSlots(hours: AgencyHours | null): string[] {
  if (!hours) return [];
  const slots: string[] = [];
  for (let h = hours.open; h <= hours.close; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
  }
  return slots;
}

export default function ReservationForm() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    departureAgency: "", returnAgency: "",
    pickupDate: "", pickupTime: "",
    returnDate: "", returnTime: "",
  });

  const agencyNames = agencies.map((a) => a.name);
  const departureHours = agencies.find((a) => a.name === formData.departureAgency)?.hours ?? null;
  const returnHours    = agencies.find((a) => a.name === formData.returnAgency)?.hours ?? null;
  const pickupSlots = getTimeSlots(departureHours);
  const returnSlots = getTimeSlots(returnHours);

  const handleDepartureChange = (value: string) =>
    setFormData({ ...formData, departureAgency: value, pickupTime: "" });
  const handleReturnAgencyChange = (value: string) =>
    setFormData({ ...formData, returnAgency: value, returnTime: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/reservation", { state: formData });
  };

  const selectClass = "w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <section id="reservation-form" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t("resForm", "title")}</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Departure Agency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />{t("resForm", "departureAgency")}
              </label>
              <select required value={formData.departureAgency} onChange={(e) => handleDepartureChange(e.target.value)} className={selectClass}>
                <option value="">{t("resForm", "selectPlaceholder")}</option>
                {agencyNames.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </div>

            {/* Return Agency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />{t("resForm", "returnAgency")}
              </label>
              <select required value={formData.returnAgency} onChange={(e) => handleReturnAgencyChange(e.target.value)} className={selectClass}>
                <option value="">{t("resForm", "selectPlaceholder")}</option>
                {agencyNames.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </div>

            {/* Pickup Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />{t("resForm", "pickupDate")}
              </label>
              <input type="date" required value={formData.pickupDate} onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })} className={selectClass} />
            </div>

            {/* Pickup Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />{t("resForm", "pickupTime")}
              </label>
              <select
                required value={formData.pickupTime}
                onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                disabled={pickupSlots.length === 0}
                className={`${selectClass} disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed`}
              >
                <option value="">{pickupSlots.length === 0 ? t("resForm", "chooseAgencyFirst") : t("resForm", "selectTime")}</option>
                {pickupSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
              </select>
              {departureHours && (
                <p className="text-xs text-gray-500 mt-1">
                  {t("resForm", "agencyHours")} : {String(departureHours.open).padStart(2, "0")}:00 – {String(departureHours.close).padStart(2, "0")}:00
                </p>
              )}
            </div>

            {/* Return Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />{t("resForm", "returnDate")}
              </label>
              <input type="date" required value={formData.returnDate} onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })} className={selectClass} />
            </div>

            {/* Return Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />{t("resForm", "returnTime")}
              </label>
              <select
                required value={formData.returnTime}
                onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })}
                disabled={returnSlots.length === 0}
                className={`${selectClass} disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed`}
              >
                <option value="">{returnSlots.length === 0 ? t("resForm", "chooseAgencyFirst") : t("resForm", "selectTime")}</option>
                {returnSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
              </select>
              {returnHours && (
                <p className="text-xs text-gray-500 mt-1">
                  {t("resForm", "agencyHours")} : {String(returnHours.open).padStart(2, "0")}:00 – {String(returnHours.close).padStart(2, "0")}:00
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="md:col-span-2 lg:col-span-3">
              <button type="submit" className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
                {t("resForm", "searchButton")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
