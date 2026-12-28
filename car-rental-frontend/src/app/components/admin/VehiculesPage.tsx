import { useState } from "react";
import { Eye, CheckCircle, XCircle, Car, Fuel, Users, Settings, Briefcase } from "lucide-react";
import { carsData } from "../../data/carsData";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";

// Simulated active reservation car IDs — derived from reservation data
// In production, this would come from cross-referencing active reservations with car IDs
const RESERVED_CAR_IDS: number[] = [3, 6, 9]; // Renault Clio, Dacia Duster, Hyundai Tucson

const categoryColors: Record<string, string> = {
  "Économique": "bg-green-100 text-green-800",
  "Compacte":   "bg-blue-100 text-blue-800",
  "Berline":    "bg-purple-100 text-purple-800",
  "SUV":        "bg-orange-100 text-orange-800",
  "Utilitaire": "bg-gray-100 text-gray-800",
};

export default function VehiculesPage() {
  const [selectedCar, setSelectedCar] = useState<typeof carsData[0] | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const available = carsData.filter((c) => !RESERVED_CAR_IDS.includes(c.id)).length;
  const reserved  = carsData.filter((c) =>  RESERVED_CAR_IDS.includes(c.id)).length;

  return (
    <div className="space-y-8">
      {/* ── Header ── */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900">Flotte de Véhicules</h3>
        <p className="text-gray-600 mt-1">Catalogue statique — visualisation de l'état en temps réel</p>
      </div>

      {/* ── Summary cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Car className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total véhicules</p>
            <p className="text-3xl font-bold text-gray-900">{carsData.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Disponibles</p>
            <p className="text-3xl font-bold text-green-600">{available}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Réservées</p>
            <p className="text-3xl font-bold text-red-600">{reserved}</p>
          </div>
        </div>
      </div>

      {/* ── Fleet table ── */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {["Véhicule", "Catégorie", "Carburant", "Trans.", "Places", "Prix / jour", "Statut", "Action"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {carsData.map((car) => {
                const isReserved = RESERVED_CAR_IDS.includes(car.id);
                return (
                  <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                    {/* Vehicle */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 rounded-lg overflow-hidden flex-shrink-0">
                          <ImageWithFallback src={car.images[0]} alt={`${car.brand} ${car.model}`} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{car.brand} {car.model}</p>
                          <p className="text-xs text-gray-500">{car.year}</p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors[car.category] || "bg-gray-100 text-gray-700"}`}>
                        {car.category}
                      </span>
                    </td>

                    {/* Fuel */}
                    <td className="px-5 py-4 text-sm text-gray-600">{car.fuel}</td>

                    {/* Transmission */}
                    <td className="px-5 py-4 text-sm text-gray-600">{car.transmission}</td>

                    {/* Seats */}
                    <td className="px-5 py-4 text-sm text-gray-600">{car.seats}</td>

                    {/* Price */}
                    <td className="px-5 py-4">
                      <span className="font-bold text-gray-900">{car.price}</span>
                      <span className="text-xs text-gray-500"> DH/j</span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      {isReserved ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                          Réservée
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          Disponible
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4">
                      <button
                        onClick={() => { setSelectedCar(car); setShowDetails(true); }}
                        className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Visual grid ── */}
      <div>
        <h4 className="text-lg font-bold text-gray-900 mb-4">Vue d'ensemble de la flotte</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {carsData.map((car) => {
            const isReserved = RESERVED_CAR_IDS.includes(car.id);
            return (
              <button
                key={car.id}
                onClick={() => { setSelectedCar(car); setShowDetails(true); }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:border-blue-200 text-left"
              >
                <div className="relative h-28">
                  <ImageWithFallback src={car.images[0]} alt={`${car.brand} ${car.model}`} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 ${isReserved ? "bg-red-900/30" : "bg-transparent"}`} />
                  <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold ${isReserved ? "bg-red-600 text-white" : "bg-green-500 text-white"}`}>
                    {isReserved ? "Réservée" : "Libre"}
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-gray-900 text-sm">{car.brand} {car.model}</p>
                  <p className="text-xs text-gray-500">{car.category} · {car.price} DH/j</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Details Dialog ── */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedCar?.brand} {selectedCar?.model}
            </DialogTitle>
          </DialogHeader>

          {selectedCar && (
            <div className="space-y-6">
              {/* Image */}
              <div className="relative h-56 rounded-xl overflow-hidden">
                <ImageWithFallback src={selectedCar.images[0]} alt={`${selectedCar.brand} ${selectedCar.model}`} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 right-3">
                  {RESERVED_CAR_IDS.includes(selectedCar.id) ? (
                    <span className="bg-red-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow">🔴 Réservée</span>
                  ) : (
                    <span className="bg-green-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow">🟢 Disponible</span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed">{selectedCar.description}</p>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <Car className="w-4 h-4 text-blue-500" />, label: "Catégorie", value: selectedCar.category },
                  { icon: <Car className="w-4 h-4 text-blue-500" />, label: "Année", value: String(selectedCar.year) },
                  { icon: <Fuel className="w-4 h-4 text-blue-500" />, label: "Carburant", value: selectedCar.fuel },
                  { icon: <Settings className="w-4 h-4 text-blue-500" />, label: "Transmission", value: selectedCar.transmission },
                  { icon: <Users className="w-4 h-4 text-blue-500" />, label: "Places", value: `${selectedCar.seats} places` },
                  { icon: <Briefcase className="w-4 h-4 text-blue-500" />, label: "Bagages", value: `${selectedCar.luggage} bagages` },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-3 flex items-center gap-2">
                    {icon}
                    <div>
                      <p className="text-xs text-gray-500">{label}</p>
                      <p className="font-semibold text-gray-900 text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-3">Équipements</p>
                <div className="grid grid-cols-2 gap-2">
                  {selectedCar.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-5 rounded-xl">
                <p className="text-sm opacity-80 mb-1">Prix de location par jour</p>
                <p className="text-4xl font-black">{selectedCar.price} DH</p>
              </div>

              <button onClick={() => setShowDetails(false)} className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                Fermer
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
