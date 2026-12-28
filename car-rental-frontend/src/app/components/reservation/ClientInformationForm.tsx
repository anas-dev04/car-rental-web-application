import { useState } from "react";
import { User, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

interface ClientInformationFormProps {
  onSubmit: (info: any) => void;
  onBack: () => void;
}

export default function ClientInformationForm({ onSubmit, onBack }: ClientInformationFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", idNumber: "", address: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("res", "clientTitle")}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />{t("res", "fullName")}
            </label>
            <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder={t("res", "fullName")} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="w-4 h-4 inline mr-1" />{t("res", "email")}
            </label>
            <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="email@example.com" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="w-4 h-4 inline mr-1" />{t("res", "phone")}
            </label>
            <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder={t("res", "phonePlaceholder")} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />{t("res", "idNumber")}
            </label>
            <input type="text" required value={formData.idNumber} onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })} placeholder={t("res", "idPlaceholder")} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />{t("res", "address")}
            </label>
            <textarea required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder={t("res", "addressPlaceholder")} rows={3} className={inputClass} />
          </div>
        </div>
        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
            {t("res", "backBtn")}
          </button>
          <button type="submit" className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            {t("res", "continueBtn")}
          </button>
        </div>
      </form>
    </div>
  );
}
