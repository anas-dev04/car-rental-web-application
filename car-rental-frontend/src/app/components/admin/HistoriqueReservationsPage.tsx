import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  Search,
  X,
} from "lucide-react";

import {
  getReservationHistory,
} from "../../api/api";


interface Reservation {
  id: number;

  pickup_agency: string;
  return_agency: string;

  pickup_date: string;
  pickup_time: string;

  return_date: string;
  return_time: string;

  car_name: string;
  price_per_day: number;
  total_days: number;
  total_amount: number;

  full_name: string;
  email: string;
  phone: string;
  identity_number: string;
  address: string;

  status: "completed";
}


export default function HistoriqueReservationsPage() {

  const [reservations, setReservations] =
    useState<Reservation[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);


  const loadHistory = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getReservationHistory();

      setReservations(data);

    } catch (err: any) {

      setError(
        err.message ||
        "Erreur lors du chargement de l'historique."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadHistory();
  }, []);


  const filteredReservations =
    useMemo(() => {

      const q =
        searchQuery
          .toLowerCase()
          .trim();

      if (!q) {
        return reservations;
      }

      return reservations.filter(
        (reservation) =>
          reservation.full_name
            .toLowerCase()
            .includes(q) ||

          reservation.car_name
            .toLowerCase()
            .includes(q) ||

          reservation.email
            .toLowerCase()
            .includes(q) ||

          reservation.phone
            .toLowerCase()
            .includes(q) ||

          String(reservation.id)
            .includes(q)
      );

    }, [
      reservations,
      searchQuery,
    ]);


  if (loading) {

    return (
      <div className="flex items-center justify-center py-20">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-600">
            Chargement de l'historique...
          </p>

        </div>

      </div>
    );

  }


  return (

    <div className="space-y-6">


      <div>

        <h3 className="text-2xl font-bold text-gray-900">
          Historique des Réservations
        </h3>

        <p className="text-gray-600 mt-1">
          Consultez les réservations terminées
        </p>

      </div>


      {error && (

        <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl">

          {error}

        </div>

      )}


      <div className="bg-white rounded-2xl shadow-md p-4">

        <div className="relative">

          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            placeholder="Rechercher par nom, véhicule, téléphone ou email..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50"
          />

          {searchQuery && (

            <button
              onClick={() =>
                setSearchQuery("")
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >

              <X className="w-4 h-4" />

            </button>

          )}

        </div>

      </div>


      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ID
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Véhicule
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Client
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date Début
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date Fin
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Montant
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>

              </tr>

            </thead>


            <tbody className="divide-y divide-gray-200">

              {filteredReservations.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >

                    Aucun historique.

                  </td>

                </tr>

              ) : (

                filteredReservations.map(
                  (reservation) => (

                    <tr
                      key={reservation.id}
                      className="hover:bg-gray-50"
                    >

                      <td className="px-6 py-4">

                        <span className="font-semibold text-blue-700">

                          RES-
                          {String(
                            reservation.id
                          ).padStart(3, "0")}

                        </span>

                      </td>


                      <td className="px-6 py-4">

                        {reservation.car_name}

                      </td>


                      <td className="px-6 py-4">

                        <div>

                          <p className="font-medium">

                            {reservation.full_name}

                          </p>

                          <p className="text-xs text-gray-500">

                            {reservation.phone}

                          </p>

                        </div>

                      </td>


                      <td className="px-6 py-4 text-sm text-gray-600">

                        {reservation.pickup_date}

                      </td>


                      <td className="px-6 py-4 text-sm text-gray-600">

                        {reservation.return_date}

                      </td>


                      <td className="px-6 py-4 font-semibold">

                        {Number(
                          reservation.total_amount
                        ).toFixed(2)}{" "}

                        MAD

                      </td>


                      <td className="px-6 py-4">

                        <button
                          onClick={() =>
                            setSelectedReservation(
                              reservation
                            )
                          }
                          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                          title="Voir"
                        >

                          <Eye className="w-4 h-4" />

                        </button>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {selectedReservation && (

        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
          onClick={() =>
            setSelectedReservation(null)
          }
        >

          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="flex justify-between items-center mb-6">

              <div>

                <h3 className="text-2xl font-bold">
                  Réservation terminée
                </h3>

                <p className="text-gray-500">

                  RES-
                  {String(
                    selectedReservation.id
                  ).padStart(3, "0")}

                </p>

              </div>

              <button
                onClick={() =>
                  setSelectedReservation(null)
                }
                className="p-2 hover:bg-gray-100 rounded-lg"
              >

                <X className="w-5 h-5" />

              </button>

            </div>


            <div className="grid grid-cols-2 gap-4">

              <Info
                label="Client"
                value={
                  selectedReservation.full_name
                }
              />

              <Info
                label="Véhicule"
                value={
                  selectedReservation.car_name
                }
              />

              <Info
                label="Téléphone"
                value={
                  selectedReservation.phone
                }
              />

              <Info
                label="Email"
                value={
                  selectedReservation.email
                }
              />

              <Info
                label="Départ"
                value={`${selectedReservation.pickup_date} ${selectedReservation.pickup_time}`}
              />

              <Info
                label="Retour"
                value={`${selectedReservation.return_date} ${selectedReservation.return_time}`}
              />

              <Info
                label="Agence départ"
                value={
                  selectedReservation.pickup_agency
                }
              />

              <Info
                label="Agence retour"
                value={
                  selectedReservation.return_agency
                }
              />

            </div>


            <div className="bg-green-50 rounded-xl p-5 mt-6">

              <p className="text-sm text-gray-600">
                Montant total
              </p>

              <p className="text-3xl font-bold text-green-700">

                {Number(
                  selectedReservation.total_amount
                ).toFixed(2)}

                {" "}MAD

              </p>

            </div>


            <button
              onClick={() =>
                setSelectedReservation(null)
              }
              className="w-full mt-6 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold"
            >

              Fermer

            </button>

          </div>

        </div>

      )}

    </div>

  );
}


function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {

  return (

    <div className="bg-gray-50 rounded-lg p-4">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-semibold text-gray-900 mt-1">
        {value || "—"}
      </p>

    </div>

  );
}