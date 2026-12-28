import { useRef } from "react";
import { Printer, CheckCircle, MapPin, Calendar, Car, User, Phone, Mail, Shield } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

interface ReservationConfirmationProps {
  clientInfo: any;
  selectedCar: any;
  reservationData: any;
  days: number;
  totalPrice: number;
  reservationNumber: string;
  onBack: () => void;
  onConfirm: () => void;
}

export default function ReservationConfirmation({
  clientInfo, selectedCar, reservationData, days, totalPrice, reservationNumber, onBack, onConfirm,
}: ReservationConfirmationProps) {
  const { t, language } = useLanguage();
  const printTriggered = useRef(false);

  const isRTL = language === "ar";

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString(language === "ar" ? "ar-MA" : language === "en" ? "en-GB" : "fr-FR", {
      day: "2-digit", month: "long", year: "numeric",
    });
  };

  const handlePrint = () => {
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) return;

    const today = new Date().toLocaleDateString(
      language === "ar" ? "ar-MA" : language === "en" ? "en-GB" : "fr-FR",
      { day: "2-digit", month: "long", year: "numeric" }
    );

    const dir = isRTL ? "rtl" : "ltr";

    win.document.write(`<!DOCTYPE html>
<html lang="${language}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${t("res", "receiptTitle")} ${reservationNumber}</title>
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: ${isRTL ? "'Segoe UI', Tahoma, Arial, sans-serif" : "'Segoe UI', Arial, sans-serif"};
      background: #f4f6fb;
      color: #1e293b;
      direction: ${dir};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page { max-width: 760px; margin: 16px auto; background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 28px rgba(0,0,0,0.10); page-break-inside: avoid; break-inside: avoid; }
    .header { background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%); color: #fff; padding: 22px 32px 18px; display: flex; justify-content: space-between; align-items: flex-start; }
    .agency-name { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
    .agency-sub  { font-size: 12px; opacity: 0.8; margin-top: 3px; }
    .receipt-label { text-align: ${isRTL ? "left" : "right"}; }
    .receipt-label h2 { font-size: 17px; font-weight: 700; }
    .receipt-label .res-num  { font-size: 12px; opacity: 0.85; margin-top: 3px; letter-spacing: 1px; }
    .receipt-label .res-date { font-size: 11px; opacity: 0.7; margin-top: 2px; }
    .notice { background: #eff6ff; border-${isRTL ? "right" : "left"}: 4px solid #2563eb; margin: 18px 28px 0; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; color: #1e40af; font-weight: 600; page-break-inside: avoid; }
    .body { padding: 18px 28px 22px; }
    .section { margin-bottom: 16px; page-break-inside: avoid; break-inside: avoid; }
    .section-title { font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 10px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; }
    .field label { display: block; font-size: 10px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; }
    .field p { font-size: 13px; font-weight: 600; color: #111827; margin-top: 1px; }
    .price-table { width: 100%; border-collapse: collapse; margin-top: 6px; }
    .price-table td { padding: 6px 0; font-size: 13px; border-bottom: 1px solid #f3f4f6; }
    .price-table td:last-child { text-align: ${isRTL ? "left" : "right"}; font-weight: 600; }
    .price-table tr.total td { border-bottom: none; font-size: 16px; font-weight: 800; color: #1d4ed8; padding-top: 10px; }
    .footer { background: #f8fafc; border-top: 1px solid #e5e7eb; padding: 13px 28px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #6b7280; page-break-inside: avoid; }
    @media print { body { background: #fff; } .page { margin: 0; box-shadow: none; border-radius: 0; } }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="agency-name">Advanced Agency</div>
      <div class="agency-sub">Location de voitures — Agadir Bay</div>
    </div>
    <div class="receipt-label">
      <h2>${t("res", "receiptTitle")}</h2>
      <div class="res-num">#${reservationNumber}</div>
      <div class="res-date">${t("res", "issuedOn")} ${today}</div>
    </div>
  </div>

  <div class="notice">⚠️ ${t("res", "printWarning")}</div>

  <div class="body">
    <div class="section">
      <div class="section-title">${t("res", "clientInfo")}</div>
      <div class="grid2">
        <div class="field"><label>${t("res", "fullNameLabel")}</label><p>${clientInfo.fullName || "—"}</p></div>
        <div class="field"><label>${t("res", "emailLabel")}</label><p>${clientInfo.email || "—"}</p></div>
        <div class="field"><label>${t("res", "phoneLabel")}</label><p>${clientInfo.phone || "—"}</p></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t("res", "vehicleSection")}</div>
      <div class="grid2">
        <div class="field"><label>${t("res", "brandModel")}</label><p>${selectedCar?.brand || ""} ${selectedCar?.model || ""}</p></div>
        <div class="field"><label>${t("res", "yearLabel")}</label><p>${selectedCar?.year || "—"}</p></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t("res", "rentalDetails")}</div>
      <div class="grid2">
        <div class="field"><label>${t("res", "pickupLocation")}</label><p>${reservationData.departureAgency || "—"}</p></div>
        <div class="field"><label>${t("res", "returnLocation")}</label><p>${reservationData.returnAgency || "—"}</p></div>
        <div class="field"><label>${t("res", "pickupDateLabel")}</label><p>${formatDate(reservationData.pickupDate)}${reservationData.pickupTime ? " " + t("res", "atTime") + " " + reservationData.pickupTime : ""}</p></div>
        <div class="field"><label>${t("res", "returnDateLabel")}</label><p>${formatDate(reservationData.returnDate)}${reservationData.returnTime ? " " + t("res", "atTime") + " " + reservationData.returnTime : ""}</p></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t("res", "financialSummary")}</div>
      <table class="price-table">
        <tr><td>${t("res", "dailyPriceLabel")}</td><td>${selectedCar?.price || 0} MAD</td></tr>
        <tr><td>${t("res", "daysCountLabel")}</td><td>${days} ${days > 1 ? t("res", "days") : t("res", "day")}</td></tr>
        <tr><td>${t("res", "insuranceLabel")}</td><td>${t("res", "insuranceValue")}</td></tr>
        <tr class="total"><td>${t("res", "totalLabel")}</td><td>${totalPrice} MAD</td></tr>
      </table>
    </div>
  </div>

  <div class="footer">
    <div><strong>Advanced Agency</strong> &nbsp;·&nbsp; Agadir Bay, Maroc</div>
    <div>
      <span>📞 +212 666-571808</span>&nbsp;&nbsp;
      <span>✉ contact@advancedagency.ma</span>
    </div>
  </div>
</div>
<script>window.onload = function(){ window.print(); }</script>
</body>
</html>`);
    win.document.close();

    if (!printTriggered.current) {
      printTriggered.current = true;
      onConfirm();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      {/* Confirmed banner */}
      <div className="flex items-center gap-3 mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
        <CheckCircle className="w-8 h-8 text-green-600 shrink-0" />
        <div>
          <p className="font-bold text-green-800 text-lg">{t("res", "confirmedTitle")}</p>
          <p className="text-green-700 text-sm">
            {t("res", "confirmedSub")} <span className="font-mono font-bold">{reservationNumber}</span>
          </p>
        </div>
      </div>

      {/* Payment notice */}
      <div className="flex items-start gap-3 mb-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <Shield className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-blue-800 text-sm leading-relaxed">
          <span className="font-bold">{t("res", "noOnlinePayment")}</span> {t("res", "payAtAgency")}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="p-4 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-gray-500 text-xs font-semibold uppercase tracking-wide">
            <User className="w-4 h-4" /> {t("res", "clientLabel")}
          </div>
          <p className="font-semibold text-gray-900">{clientInfo.fullName}</p>
          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1"><Mail className="w-3.5 h-3.5" /> {clientInfo.email}</p>
          <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5"><Phone className="w-3.5 h-3.5" /> {clientInfo.phone}</p>
        </div>

        <div className="p-4 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-gray-500 text-xs font-semibold uppercase tracking-wide">
            <Car className="w-4 h-4" /> {t("res", "vehicleLabel")}
          </div>
          <p className="font-semibold text-gray-900">{selectedCar?.brand} {selectedCar?.model}</p>
          <p className="text-sm text-gray-500">{selectedCar?.year}</p>
          <p className="text-sm text-blue-600 font-bold mt-1">{selectedCar?.price} MAD / {t("res", "day")}</p>
        </div>

        <div className="p-4 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-gray-500 text-xs font-semibold uppercase tracking-wide">
            <Calendar className="w-4 h-4" /> {t("res", "datesCard")}
          </div>
          <p className="text-sm text-gray-700">
            <span className="font-medium">{t("res", "departure")} :</span> {formatDate(reservationData.pickupDate)}
            {reservationData.pickupTime && ` ${t("res", "atTime")} ${reservationData.pickupTime}`}
          </p>
          <p className="text-sm text-gray-700 mt-1">
            <span className="font-medium">{t("res", "returnLabel")} :</span> {formatDate(reservationData.returnDate)}
            {reservationData.returnTime && ` ${t("res", "atTime")} ${reservationData.returnTime}`}
          </p>
          <p className="text-sm text-gray-500 mt-1">{days} {days > 1 ? t("res", "days") : t("res", "day")}</p>
        </div>

        <div className="p-4 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-gray-500 text-xs font-semibold uppercase tracking-wide">
            <MapPin className="w-4 h-4" /> {t("res", "agenciesCard")}
          </div>
          <p className="text-sm text-gray-700"><span className="font-medium">{t("res", "departure")} :</span> {reservationData.departureAgency || "—"}</p>
          <p className="text-sm text-gray-700 mt-1"><span className="font-medium">{t("res", "returnLabel")} :</span> {reservationData.returnAgency || "—"}</p>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white rounded-xl mb-8">
        <span className="font-semibold text-lg">{t("res", "totalAgency")}</span>
        <span className="text-3xl font-bold">{totalPrice} MAD</span>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button type="button" onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
          {t("res", "backBtn")}
        </button>
        <button type="button" onClick={handlePrint} className="flex-1 flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-6 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-blue-200">
          <Printer className="w-6 h-6" />
          {t("res", "printBtn")}
        </button>
      </div>
    </div>
  );
}
