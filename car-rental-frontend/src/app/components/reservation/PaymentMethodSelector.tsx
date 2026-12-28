import { useState } from "react";
import { CreditCard, Landmark } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

interface PaymentMethodSelectorProps {
  onSubmit: (method: string) => void;
  onBack: () => void;
}

export default function PaymentMethodSelector({ onSubmit, onBack }: PaymentMethodSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(selectedMethod);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Méthode de paiement</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Radio Group for Payment Methods */}
        <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
          <div className="space-y-4">
            {/* Credit Card Option */}
            <div className="flex items-start space-x-3 p-4 border-2 rounded-xl transition-all hover:border-blue-300"
              style={{
                borderColor: selectedMethod === "card" ? "#2563eb" : "#e5e7eb",
                backgroundColor: selectedMethod === "card" ? "#eff6ff" : "#ffffff"
              }}
            >
              <RadioGroupItem value="card" id="payment-card" className="mt-1" />
              <Label htmlFor="payment-card" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Carte bancaire</p>
                    <p className="text-sm text-gray-600">Paiement sécurisé par carte</p>
                  </div>
                </div>
              </Label>
            </div>

            {/* Bank Transfer Option */}
            <div className="flex items-start space-x-3 p-4 border-2 rounded-xl transition-all hover:border-blue-300"
              style={{
                borderColor: selectedMethod === "bank" ? "#2563eb" : "#e5e7eb",
                backgroundColor: selectedMethod === "bank" ? "#eff6ff" : "#ffffff"
              }}
            >
              <RadioGroupItem value="bank" id="payment-bank" className="mt-1" />
              <Label htmlFor="payment-bank" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Landmark className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Virement bancaire</p>
                    <p className="text-sm text-gray-600">Recevoir les détails par email</p>
                  </div>
                </div>
              </Label>
            </div>
          </div>
        </RadioGroup>

        {/* Credit Card Form - Only shown when card is selected */}
        {selectedMethod === "card" && (
          <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Informations de carte</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Numéro de carte
              </label>
              <input
                type="text"
                required
                placeholder="1234 5678 9012 3456"
                value={cardDetails.cardNumber}
                onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                maxLength={19}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom sur la carte
              </label>
              <input
                type="text"
                required
                placeholder="JEAN DUPONT"
                value={cardDetails.cardName}
                onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date d'expiration
                </label>
                <input
                  type="text"
                  required
                  placeholder="MM/AA"
                  value={cardDetails.expiryDate}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
                  maxLength={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                <input
                  type="text"
                  required
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                  maxLength={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bank Transfer Message - Only shown when bank is selected */}
        {selectedMethod === "bank" && (
          <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-gray-800 font-medium">
              Vous recevrez les informations bancaires par email pour effectuer le virement.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Une fois le virement effectué, votre réservation sera confirmée sous 24-48 heures.
            </p>
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Retour
          </button>
          <button
            type="submit"
            disabled={!selectedMethod}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Confirmer la réservation
          </button>
        </div>
      </form>
    </div>
  );
}