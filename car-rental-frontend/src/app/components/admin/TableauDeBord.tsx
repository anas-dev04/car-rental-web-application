import { useEffect, useState } from "react";
import {
  Car,
  ShoppingCart,
  CheckCircle,
  XCircle,
  DollarSign,
  TrendingUp,
} from "lucide-react";

import { carsData } from "../../data/carsData";
import { getDashboardData } from "../../api/api";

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
  status: "pending" | "confirmed" | "completed";
  created_at: string;
  updated_at: string;
}

interface DashboardData {
  total_reservations: number;
  total_revenue: number;
  current_month_revenue: number;
  previous_month_revenue: number;
  trend: number;
  reservations: Reservation[];
}

export default function TableauDeBord() {
  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /**
   * =========================
   * LOAD DASHBOARD
   * =========================
   */
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDashboardData();

        setDashboard(data);
      } catch (error) {
        console.error(
          "Erreur dashboard:",
          error
        );

        setError(
          error instanceof Error
            ? error.message
            : "Erreur lors du chargement du tableau de bord"
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  /**
   * =========================
   * CARS
   * =========================
   */

  const totalCars = carsData.length;

  /**
   * Une voiture est considérée comme
   * non disponible si elle possède
   * une réservation pending/confirmed
   * qui couvre la date actuelle.
   */
  const today = new Date();

  const unavailableCars = carsData.filter((car) => {
    const carName = `${car.brand} ${car.model}`;

    return (
      dashboard?.reservations.some((reservation) => {
        if (
          reservation.car_name !== carName
        ) {
          return false;
        }

        if (
          reservation.status !== "pending" &&
          reservation.status !== "confirmed"
        ) {
          return false;
        }

        const pickupDate = new Date(
          reservation.pickup_date
        );

        const returnDate = new Date(
          reservation.return_date
        );

        return (
          today >= pickupDate &&
          today <= returnDate
        );
      }) ?? false
    );
  }).length;

  const availableCars =
    totalCars - unavailableCars;

  /**
   * =========================
   * RESERVATIONS
   * =========================
   */

  const totalReservations =
    dashboard?.total_reservations ?? 0;

  const totalRevenue =
    dashboard?.total_revenue ?? 0;

  const trend =
    dashboard?.trend ?? 0;

  /**
   * =========================
   * FORMAT PRICE
   * =========================
   */

  const formatAmount = (amount: number) => {
    return `${new Intl.NumberFormat("fr-FR").format(
      amount
    )} DH`;
  };

  /**
   * =========================
   * FORMAT DATE
   * =========================
   */

  const formatDate = (date: string) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "fr-FR"
    );
  };

  /**
   * =========================
   * STATUS
   * =========================
   */

  const getStatusLabel = (
    status: Reservation["status"]
  ) => {
    switch (status) {
      case "pending":
        return "En attente";

      case "confirmed":
        return "En cours";

      case "completed":
        return "Terminée";

      default:
        return status;
    }
  };

  /**
   * =========================
   * STATS
   * =========================
   */

  const stats = [
    {
      title: "Total Voitures",
      value: totalCars.toString(),
      change: `${totalCars} véhicules`,
      icon: Car,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Total Réservations",
      value: totalReservations.toLocaleString(
        "fr-FR"
      ),
      change: "Toutes les réservations",
      icon: ShoppingCart,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Voitures Disponibles",
      value: availableCars.toString(),
      change:
        totalCars > 0
          ? `${Math.round(
              (availableCars / totalCars) * 100
            )}% du total`
          : "0% du total",
      icon: CheckCircle,
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Voitures Non Disponibles",
      value: unavailableCars.toString(),
      change:
        totalCars > 0
          ? `${Math.round(
              (unavailableCars / totalCars) * 100
            )}% du total`
          : "0% du total",
      icon: XCircle,
      bgColor: "bg-red-50",
      iconColor: "text-red-600",
    },
    {
      title: "Revenus Total",
      value: formatAmount(totalRevenue),
      change:
        "Total des réservations",
      icon: DollarSign,
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Tendance",
      value: `${trend >= 0 ? "+" : ""}${trend}%`,
      change:
        "Performance globale",
      icon: TrendingUp,
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
    },
  ];

  /**
   * =========================
   * LOADING
   * =========================
   */

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map(
            (_, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 animate-pulse"
              >
                <div className="h-12 w-12 bg-gray-200 rounded-xl mb-4" />

                <div className="h-4 bg-gray-200 rounded w-32 mb-2" />

                <div className="h-8 bg-gray-200 rounded w-24" />
              </div>
            )
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="h-6 bg-gray-200 rounded w-64 animate-pulse" />
        </div>
      </div>
    );
  }

  /**
   * =========================
   * ERROR
   * =========================
   */

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="text-red-600 font-medium">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`${stat.bgColor} p-3 rounded-xl`}
              >
                <stat.icon
                  className={`w-6 h-6 ${stat.iconColor}`}
                />
              </div>

              <span className="text-gray-500 text-sm font-medium">
                {stat.change}
              </span>
            </div>

            <h3 className="text-gray-600 text-sm mb-1">
              {stat.title}
            </h3>

            <p className="text-3xl font-bold text-gray-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">
            Réservations Récentes
          </h3>

          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            Voir tout →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Véhicule
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date Début
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date Fin
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {dashboard?.reservations.map(
                (booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      RES-{String(booking.id).padStart(3, "0")}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {booking.full_name}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {booking.car_name}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(
                        booking.pickup_date
                      )}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(
                        booking.return_date
                      )}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status ===
                          "pending"
                            ? "bg-blue-100 text-blue-800"
                            : booking.status ===
                              "confirmed"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {getStatusLabel(
                          booking.status
                        )}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatAmount(
                        Number(
                          booking.total_amount
                        )
                      )}
                    </td>
                  </tr>
                )
              )}

              {dashboard?.reservations.length ===
                0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Aucune réservation trouvée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}