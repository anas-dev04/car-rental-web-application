import { useEffect, useState } from "react";
import { User, Lock, History } from "lucide-react";

import {
  getCurrentAdmin,
  updateAdminProfile,
  changeAdminPassword,
  getReservationHistory,
} from "../../api/api";

export default function ParametresPage() {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [historyData, setHistoryData] = useState<any[]>([]);

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  /**
   * =========================
   * LOAD ADMIN
   * =========================
   */
  useEffect(() => {
    loadAdmin();
    loadHistory();
  }, []);

  const loadAdmin = async () => {
    try {
      const admin = await getCurrentAdmin();

      setProfileData({
        name: admin.name || "",
        email: admin.email || "",
        phone: admin.phone || "",
      });
    } catch (error: any) {
      console.error(error);

      alert(
        error.message ||
          "Impossible de charger les informations du profil."
      );
    } finally {
      setLoadingProfile(false);
    }
  };

  /**
   * =========================
   * LOAD RESERVATION HISTORY
   * =========================
   */
  const loadHistory = async () => {
    try {
      const reservations = await getReservationHistory();

      setHistoryData(reservations || []);
    } catch (error: any) {
      console.error(error);

      alert(
        error.message ||
          "Impossible de charger l'historique."
      );
    } finally {
      setLoadingHistory(false);
    }
  };

  /**
   * =========================
   * UPDATE PROFILE
   * =========================
   */
  const handleProfileUpdate = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setSavingProfile(true);

      const result = await updateAdminProfile({
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
      });

      setProfileData({
        name: result.admin.name || "",
        email: result.admin.email || "",
        phone: result.admin.phone || "",
      });

      alert(
        result.message ||
          "Profil mis à jour avec succès!"
      );
    } catch (error: any) {
      console.error(error);

      alert(
        error.message ||
          "Erreur lors de la mise à jour du profil."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  /**
   * =========================
   * CHANGE PASSWORD
   * =========================
   */
  const handlePasswordChange = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      alert(
        "Les mots de passe ne correspondent pas!"
      );

      return;
    }

    try {
      setSavingPassword(true);

      const result = await changeAdminPassword({
        current_password:
          passwordData.currentPassword,

        new_password:
          passwordData.newPassword,

        new_password_confirmation:
          passwordData.confirmPassword,
      });

      alert(
        result.message ||
          "Mot de passe modifié avec succès!"
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      console.error(error);

      alert(
        error.message ||
          "Erreur lors du changement de mot de passe."
      );
    } finally {
      setSavingPassword(false);
    }
  };

  /**
   * =========================
   * LOADING
   * =========================
   */
  if (loadingProfile) {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            Paramètres
          </h3>

          <p className="text-gray-600 mt-1">
            Chargement des informations...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900">
          Paramètres
        </h3>

        <p className="text-gray-600 mt-1">
          Gérez vos informations administrateur
        </p>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Profile Settings */}
        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-blue-50 p-3 rounded-xl">
              <User className="w-6 h-6 text-blue-600" />
            </div>

            <h4 className="text-xl font-bold text-gray-900">
              Modifier le Profil
            </h4>

          </div>


          <form
            onSubmit={handleProfileUpdate}
            className="space-y-4"
          >

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom
              </label>

              <input
                type="text"
                value={profileData.name}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    name: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>

              <input
                type="email"
                value={profileData.email}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    email: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>

              <input
                type="tel"
                value={profileData.phone}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    phone: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>


            <button
              type="submit"
              disabled={savingProfile}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {savingProfile
                ? "Mise à jour..."
                : "Mettre à jour le profil"}
            </button>

          </form>
        </div>


        {/* Password Change */}
        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-purple-50 p-3 rounded-xl">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>

            <h4 className="text-xl font-bold text-gray-900">
              Changer le Mot de Passe
            </h4>

          </div>


          <form
            onSubmit={handlePasswordChange}
            className="space-y-4"
          >

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe actuel
              </label>

              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword:
                      e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nouveau mot de passe
              </label>

              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword:
                      e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe
              </label>

              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword:
                      e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>


            <button
              type="submit"
              disabled={savingPassword}
              className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {savingPassword
                ? "Modification..."
                : "Changer le mot de passe"}
            </button>

          </form>
        </div>

      </div>


      {/* Reservation History */}
      <div className="bg-white rounded-2xl shadow-md p-6">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-green-50 p-3 rounded-xl">
            <History className="w-6 h-6 text-green-600" />
          </div>

          <h4 className="text-xl font-bold text-gray-900">
            Historique des Réservations
          </h4>

        </div>


        {loadingHistory ? (
          <p className="text-gray-500">
            Chargement de l'historique...
          </p>
        ) : historyData.length === 0 ? (
          <p className="text-gray-500">
            Aucune réservation terminée.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Véhicule
                  </th>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Début
                  </th>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Fin
                  </th>

                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Montant
                  </th>

                </tr>

              </thead>


              <tbody className="bg-white divide-y divide-gray-200">

                {historyData.map(
                  (reservation: any) => (
                    <tr
                      key={reservation.id}
                      className="hover:bg-gray-50 transition-colors"
                    >

                      <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {reservation.id}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                        {reservation.full_name}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                        {reservation.car_name}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        {reservation.pickup_date}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        {reservation.return_date}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                        €{reservation.total_amount}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}