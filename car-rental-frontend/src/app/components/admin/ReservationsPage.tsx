import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  Check,
  X,
  Search,
  Printer,
  CheckCircle,
  Plus,
} from "lucide-react";

import {
  getReservations,
  deleteReservation,
  confirmReservationApi,
  terminateReservationApi,
  createReservation,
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

  status:
    | "pending"
    | "confirmed"
    | "cancelled"
    | "completed";

  created_at?: string;
  updated_at?: string;
}


/*
|--------------------------------------------------------------------------
| Status helpers
|--------------------------------------------------------------------------
*/

function getStatusLabel(status: Reservation["status"]) {
  switch (status) {
    case "pending":
      return "En attente";

    case "confirmed":
      return "En cours";

    case "completed":
      return "Terminée";

    case "cancelled":
      return "Annulée";

    default:
      return status;
  }
}


function getStatusColor(status: Reservation["status"]) {
  switch (status) {
    case "pending":
      return "bg-orange-100 text-orange-700";

    case "confirmed":
      return "bg-blue-100 text-blue-700";

    case "completed":
      return "bg-green-100 text-green-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}


/*
|--------------------------------------------------------------------------
| Contrat imprimable
|--------------------------------------------------------------------------
*/

function printRentalContract(reservation: Reservation) {
  const win = window.open(
    "",
    "_blank",
    "width=900,height=800"
  );

  if (!win) {
    alert(
      "Impossible d'ouvrir le contrat. Autorisez les fenêtres popup."
    );
    return;
  }

  const today = new Date().toLocaleDateString(
    "fr-FR",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  const contractNumber =
    `CONT-${String(reservation.id).padStart(5, "0")}`;

  win.document.write(`
    <!DOCTYPE html>

    <html lang="fr">

    <head>

      <meta charset="UTF-8">

      <title>
        Contrat ${contractNumber}
      </title>

      <style>

        @page {
          size: A4;
          margin: 12mm;
        }

        * {
          box-sizing: border-box;
        }

        body {
          font-family:
            Arial,
            Helvetica,
            sans-serif;

          color: #1f2937;

          margin: 0;

          background: white;
        }

        .header {
          background: #2563eb;
          color: white;
          padding: 25px;
          display: flex;
          justify-content: space-between;
          border-radius: 10px 10px 0 0;
        }

        .agency {
          font-size: 25px;
          font-weight: bold;
        }

        .agency-info {
          margin-top: 8px;
          line-height: 1.7;
          font-size: 13px;
        }

        .contract {
          text-align: right;
        }

        .contract-title {
          font-size: 18px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .contract-number {
          font-size: 22px;
          font-weight: bold;
          margin-top: 6px;
        }

        .date {
          margin-top: 5px;
          font-size: 12px;
        }

        .document {
          border: 1px solid #dbeafe;
          border-top: none;
        }

        .section {
          padding: 18px 22px;
          border-bottom: 1px solid #e5e7eb;
        }

        .section-title {
          color: #2563eb;
          font-size: 14px;
          font-weight: bold;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px 30px;
        }

        .field label {
          display: block;
          color: #6b7280;
          font-size: 11px;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .field p {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
        }

        .total {
          background: #2563eb;
          color: white;
          padding: 18px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .total-label {
          font-size: 16px;
          font-weight: bold;
        }

        .total-value {
          font-size: 25px;
          font-weight: bold;
        }

        .terms {
          padding-left: 20px;
        }

        .terms li {
          margin-bottom: 7px;
          font-size: 11px;
          line-height: 1.5;
        }

        .signatures {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .signature {
          border: 1px solid #d1d5db;
          min-height: 100px;
          padding: 15px;
        }

        .signature-title {
          font-size: 12px;
          color: #6b7280;
          font-weight: bold;
        }

        .signature-line {
          margin-top: 55px;
          border-bottom: 1px solid #9ca3af;
        }

        .signature-name {
          text-align: center;
          margin-top: 5px;
          font-size: 11px;
        }

        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }

      </style>

    </head>

    <body>

      <div class="header">

        <div>

          <div class="agency">
            Advanced Agency
          </div>

          <div class="agency-info">
            Agadir Bay, Maroc<br>
            Tél : +212 666-571808<br>
            Email : contact@advancedagency.ma
          </div>

        </div>

        <div class="contract">

          <div class="contract-title">
            Contrat de Location
          </div>

          <div class="contract-number">
            ${contractNumber}
          </div>

          <div class="date">
            Émis le ${today}
          </div>

        </div>

      </div>


      <div class="document">


        <div class="section">

          <div class="section-title">
            Informations de la réservation
          </div>

          <div class="grid">

            <div class="field">
              <label>N° Réservation</label>
              <p>RES-${String(reservation.id).padStart(3, "0")}</p>
            </div>

            <div class="field">
              <label>N° Contrat</label>
              <p>${contractNumber}</p>
            </div>

            <div class="field">
              <label>Date de départ</label>
              <p>
                ${reservation.pickup_date}
                à
                ${reservation.pickup_time}
              </p>
            </div>

            <div class="field">
              <label>Date de retour</label>
              <p>
                ${reservation.return_date}
                à
                ${reservation.return_time}
              </p>
            </div>

            <div class="field">
              <label>Agence de départ</label>
              <p>${reservation.pickup_agency}</p>
            </div>

            <div class="field">
              <label>Agence de retour</label>
              <p>${reservation.return_agency}</p>
            </div>

            <div class="field">
              <label>Durée</label>
              <p>
                ${reservation.total_days}
                jour(s)
              </p>
            </div>

          </div>

        </div>


        <div class="section">

          <div class="section-title">
            Informations du client
          </div>

          <div class="grid">

            <div class="field">
              <label>Nom complet</label>
              <p>${reservation.full_name}</p>
            </div>

            <div class="field">
              <label>Téléphone</label>
              <p>${reservation.phone}</p>
            </div>

            <div class="field">
              <label>Email</label>
              <p>${reservation.email}</p>
            </div>

            <div class="field">
              <label>CIN / Passeport</label>
              <p>${reservation.identity_number}</p>
            </div>

            <div class="field">
              <label>Adresse</label>
              <p>${reservation.address}</p>
            </div>

          </div>

        </div>


        <div class="section">

          <div class="section-title">
            Informations du véhicule
          </div>

          <div class="grid">

            <div class="field">
              <label>Véhicule</label>
              <p>${reservation.car_name}</p>
            </div>

            <div class="field">
              <label>Prix par jour</label>
              <p>
                ${Number(reservation.price_per_day).toFixed(2)}
                MAD
              </p>
            </div>

            <div class="field">
              <label>Nombre de jours</label>
              <p>${reservation.total_days}</p>
            </div>

          </div>

        </div>


        <div class="total">

          <span class="total-label">
            Montant Total
          </span>

          <span class="total-value">
            ${Number(reservation.total_amount).toFixed(2)}
            MAD
          </span>

        </div>


        <div class="section">

          <div class="section-title">
            Conditions Générales de Location
          </div>

          <ul class="terms">

            <li>
              Le conducteur doit être titulaire
              d'un permis de conduire valide.
            </li>

            <li>
              Le locataire est responsable des
              dommages causés au véhicule pendant
              la période de location.
            </li>

            <li>
              Le véhicule doit être restitué dans
              le même état qu'à la remise.
            </li>

            <li>
              Toute infraction routière commise
              pendant la location est à la charge
              du locataire.
            </li>

            <li>
              En cas d'accident, le locataire doit
              contacter immédiatement l'agence.
            </li>

            <li>
              Le locataire s'engage à respecter
              le code de la route marocain.
            </li>

          </ul>

        </div>


        <div class="section">

          <div class="section-title">
            Signatures
          </div>

          <div class="signatures">

            <div class="signature">

              <div class="signature-title">
                Signature de l'Agence
              </div>

              <div class="signature-line"></div>

              <div class="signature-name">
                Advanced Agency
              </div>

            </div>


            <div class="signature">

              <div class="signature-title">
                Signature du Client
              </div>

              <div class="signature-line"></div>

              <div class="signature-name">
                ${reservation.full_name}
              </div>

            </div>

          </div>

        </div>


      </div>

      <script>
        window.onload = function() {
          window.print();
        };
      </script>

    </body>

    </html>
  `);

  win.document.close();
}


/*
|--------------------------------------------------------------------------
| Main component
|--------------------------------------------------------------------------
*/

export default function ReservationsPage() {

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

  const [showDetails, setShowDetails] =
    useState(false);

  const [confirmingId, setConfirmingId] =
    useState<number | null>(null);

  const [terminatingId, setTerminatingId] =
    useState<number | null>(null);

  const [deletingId, setDeletingId] =
    useState<number | null>(null);


  /*
  |--------------------------------------------------------------------------
  | Add reservation states
  |--------------------------------------------------------------------------
  */

  const [showAddReservation, setShowAddReservation] =
    useState(false);

  const [addingReservation, setAddingReservation] =
    useState(false);

  const [newReservation, setNewReservation] =
    useState({
      pickup_agency: "",
      return_agency: "",

      pickup_date: "",
      pickup_time: "",

      return_date: "",
      return_time: "",

      car_name: "",
      price_per_day: "",

      full_name: "",
      email: "",
      phone: "",
      identity_number: "",
      address: "",
    });


  /*
  |--------------------------------------------------------------------------
  | Load reservations
  |--------------------------------------------------------------------------
  */

  const loadReservations = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getReservations();

      setReservations(data);

    } catch (err: any) {

      console.error(err);

      setError(
        err.message ||
        "Erreur lors du chargement des réservations."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadReservations();
  }, []);


  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  const filteredReservations = useMemo(() => {

    const q =
      searchQuery
        .toLowerCase()
        .trim();

    if (!q) {
      return reservations;
    }

    return reservations.filter((reservation) => {

      return (
        reservation.full_name
          .toLowerCase()
          .includes(q) ||

        String(reservation.id)
          .includes(q) ||

        reservation.phone
          .toLowerCase()
          .includes(q) ||

        reservation.email
          .toLowerCase()
          .includes(q) ||

        reservation.car_name
          .toLowerCase()
          .includes(q)
      );

    });

  }, [reservations, searchQuery]);


  /*
  |--------------------------------------------------------------------------
  | New reservation change
  |--------------------------------------------------------------------------
  */

  const handleNewReservationChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const {
      name,
      value,
    } = e.target;

    setNewReservation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  /*
  |--------------------------------------------------------------------------
  | Calculate reservation days
  |--------------------------------------------------------------------------
  */

  const calculateReservationDays = () => {

    if (
      !newReservation.pickup_date ||
      !newReservation.return_date
    ) {
      return 1;
    }

    const pickup =
      new Date(
        newReservation.pickup_date
      );

    const returnDate =
      new Date(
        newReservation.return_date
      );

    const difference =
      returnDate.getTime() -
      pickup.getTime();

    const days =
      Math.ceil(
        difference /
        (1000 * 60 * 60 * 24)
      );

    return days > 0
      ? days
      : 1;
  };


  const newReservationDays =
    calculateReservationDays();

  const newReservationPrice =
    Number(
      newReservation.price_per_day
    ) || 0;

  const newReservationTotal =
    newReservationPrice *
    newReservationDays;


  /*
  |--------------------------------------------------------------------------
  | Add reservation
  |--------------------------------------------------------------------------
  */

  const handleAddReservation = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      newReservation.return_date <
      newReservation.pickup_date
    ) {

      alert(
        "La date de retour doit être après la date de départ."
      );

      return;
    }


    if (
      !newReservation.car_name.trim()
    ) {

      alert(
        "Veuillez saisir le véhicule."
      );

      return;
    }


    if (
      !newReservation.price_per_day
    ) {

      alert(
        "Veuillez saisir le prix par jour."
      );

      return;
    }


    try {

      setAddingReservation(true);


      const result =
        await createReservation({

          pickup_agency:
            newReservation.pickup_agency,

          return_agency:
            newReservation.return_agency,

          pickup_date:
            newReservation.pickup_date,

          pickup_time:
            newReservation.pickup_time,

          return_date:
            newReservation.return_date,

          return_time:
            newReservation.return_time,

          car_name:
            newReservation.car_name,

          price_per_day:
            newReservationPrice,

          total_days:
            newReservationDays,

          total_amount:
            newReservationTotal,

          full_name:
            newReservation.full_name,

          email:
            newReservation.email,

          phone:
            newReservation.phone,

          identity_number:
            newReservation.identity_number,

          address:
            newReservation.address,
        });


      const createdReservation =
        result.reservation ??
        result;


      setReservations((prev) => [
        createdReservation,
        ...prev,
      ]);


      setShowAddReservation(false);


      setNewReservation({

        pickup_agency: "",
        return_agency: "",

        pickup_date: "",
        pickup_time: "",

        return_date: "",
        return_time: "",

        car_name: "",
        price_per_day: "",

        full_name: "",
        email: "",
        phone: "",
        identity_number: "",
        address: "",
      });


    } catch (err: any) {

      console.error(
        "Erreur création réservation:",
        err
      );

      alert(
        err?.message ||
        "Erreur lors de la création de la réservation."
      );

    } finally {

      setAddingReservation(false);

    }
  };


  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  const handleDelete = async (
    reservation: Reservation
  ) => {

    const confirmed =
      window.confirm(
        `Voulez-vous vraiment supprimer la réservation RES-${String(
          reservation.id
        ).padStart(3, "0")} ?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setDeletingId(
        reservation.id
      );

      await deleteReservation(
        reservation.id
      );

      setReservations((prev) =>
        prev.filter(
          (item) =>
            item.id !== reservation.id
        )
      );

    } catch (err: any) {

      alert(
        err.message ||
        "Erreur lors de la suppression."
      );

    } finally {

      setDeletingId(null);

    }
  };


  /*
  |--------------------------------------------------------------------------
  | Confirm
  |--------------------------------------------------------------------------
  */

  const handleConfirm = async (
    reservation: Reservation
  ) => {

    const confirmed =
      window.confirm(
        `Confirmer la réservation RES-${String(
          reservation.id
        ).padStart(3, "0")} pour ${reservation.full_name} ?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setConfirmingId(
        reservation.id
      );

      const updated =
        await confirmReservationApi(
          reservation.id
        );


      setReservations((prev) =>
        prev.map((item) =>
          item.id === updated.id
            ? updated
            : item
        )
      );


      /*
       * Contract after confirmation
       */
      printRentalContract(updated);

    } catch (err: any) {

      alert(
        err.message ||
        "Erreur lors de la confirmation."
      );

    } finally {

      setConfirmingId(null);

    }
  };


  /*
  |--------------------------------------------------------------------------
  | Terminate
  |--------------------------------------------------------------------------
  */

  const handleTerminate = async (
    reservation: Reservation
  ) => {

    const confirmed =
      window.confirm(
        `Terminer la réservation RES-${String(
          reservation.id
        ).padStart(3, "0")} ?\n\nLa réservation sera déplacée vers l'historique.`
      );

    if (!confirmed) {
      return;
    }

    try {

      setTerminatingId(
        reservation.id
      );

      await terminateReservationApi(
        reservation.id
      );


      /*
       * Remove from active reservations
       */
      setReservations((prev) =>
        prev.filter(
          (item) =>
            item.id !== reservation.id
        )
      );

    } catch (err: any) {

      alert(
        err.message ||
        "Erreur lors de la terminaison."
      );

    } finally {

      setTerminatingId(null);

    }
  };


  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {

    return (

      <div className="flex items-center justify-center py-20">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-600">
            Chargement des réservations...
          </p>

        </div>

      </div>

    );

  }


  return (

    <div className="space-y-6">


      {/* ================================================================
          HEADER
      ================================================================= */}

      <div className="flex items-center justify-between gap-4">

        <div>

          <h3 className="text-2xl font-bold text-gray-900">
            Gestion des Réservations
          </h3>

          <p className="text-gray-600 mt-1">
            Gérez toutes les réservations clients
          </p>

        </div>


        {/* ADD RESERVATION */}

        <button
          type="button"
          onClick={() =>
            setShowAddReservation(true)
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
        >

          <Plus className="w-5 h-5" />

          Ajouter une réservation

        </button>

      </div>


      {/* ================================================================
          ERROR
      ================================================================= */}

      {error && (

        <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl">

          {error}

        </div>

      )}


      {/* ================================================================
          SEARCH
      ================================================================= */}

      <div className="bg-white rounded-2xl shadow-md p-4">

        <div className="relative">

          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            placeholder="Rechercher par nom, n° réservation, téléphone ou email..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50 focus:bg-white transition-colors"
          />


          {searchQuery && (

            <button
              onClick={() =>
                setSearchQuery("")
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >

              <X className="w-4 h-4" />

            </button>

          )}

        </div>


        {searchQuery && (

          <p className="text-xs text-gray-500 mt-2 ml-1">

            {filteredReservations.length} résultat
            {filteredReservations.length !== 1
              ? "s"
              : ""}

          </p>

        )}

      </div>


      {/* ================================================================
          TABLE
      ================================================================= */}

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                {[
                  "ID",
                  "Véhicule",
                  "Client",
                  "Date Début",
                  "Date Fin",
                  "Statut",
                  "Actions",
                ].map((title) => (

                  <th
                    key={title}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {title}
                  </th>

                ))}

              </tr>

            </thead>


            <tbody className="bg-white divide-y divide-gray-200">

              {filteredReservations.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >

                    Aucune réservation trouvée.

                  </td>

                </tr>

              ) : (

                filteredReservations.map(
                  (reservation) => (

                    <tr
                      key={reservation.id}
                      className="hover:bg-gray-50 transition-colors"
                    >

                      {/* ID */}

                      <td className="px-6 py-4">

                        <span className="font-semibold text-blue-700">

                          RES-
                          {String(
                            reservation.id
                          ).padStart(3, "0")}

                        </span>

                      </td>


                      {/* Car */}

                      <td className="px-6 py-4">

                        <span className="text-gray-900">

                          {reservation.car_name}

                        </span>

                      </td>


                      {/* Client */}

                      <td className="px-6 py-4">

                        <div>

                          <p className="font-medium text-gray-900">

                            {reservation.full_name}

                          </p>

                          <p className="text-xs text-gray-500">

                            {reservation.phone}

                          </p>

                        </div>

                      </td>


                      {/* Start */}

                      <td className="px-6 py-4 text-sm text-gray-600">

                        <div>

                          {reservation.pickup_date}

                        </div>

                        <div className="text-xs text-gray-400">

                          {reservation.pickup_time}

                        </div>

                      </td>


                      {/* End */}

                      <td className="px-6 py-4 text-sm text-gray-600">

                        <div>

                          {reservation.return_date}

                        </div>

                        <div className="text-xs text-gray-400">

                          {reservation.return_time}

                        </div>

                      </td>


                      {/* Status */}

                      <td className="px-6 py-4">

                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(
                            reservation.status
                          )}`}
                        >

                          {getStatusLabel(
                            reservation.status
                          )}

                        </span>

                      </td>


                      {/* Actions */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-2">


                          {/* Voir */}

                          <button
                            onClick={() => {

                              setSelectedReservation(
                                reservation
                              );

                              setShowDetails(true);

                            }}
                            title="Voir les détails"
                            className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                          >

                            <Eye className="w-4 h-4" />

                          </button>


                          {/* Pending */}

                          {reservation.status ===
                            "pending" && (

                            <>

                              <button
                                onClick={() =>
                                  handleConfirm(
                                    reservation
                                  )
                                }
                                disabled={
                                  confirmingId ===
                                  reservation.id
                                }
                                title="Confirmer"
                                className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors font-medium disabled:opacity-50"
                              >

                                {confirmingId ===
                                reservation.id
                                  ? "..."
                                  : (
                                    <>
                                      <Check className="w-4 h-4 inline mr-1" />
                                      Confirmer
                                    </>
                                  )}

                              </button>


                              <button
                                onClick={() =>
                                  handleDelete(
                                    reservation
                                  )
                                }
                                disabled={
                                  deletingId ===
                                  reservation.id
                                }
                                title="Supprimer"
                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50"
                              >

                                <X className="w-4 h-4" />

                              </button>

                            </>

                          )}


                          {/* Confirmed */}

                          {reservation.status ===
                            "confirmed" && (

                            <button
                              onClick={() =>
                                handleTerminate(
                                  reservation
                                )
                              }
                              disabled={
                                terminatingId ===
                                reservation.id
                              }
                              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium disabled:opacity-50"
                            >

                              {terminatingId ===
                              reservation.id
                                ? "..."
                                : "Terminer"}

                            </button>

                          )}

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ================================================================
          ADD RESERVATION MODAL
      ================================================================= */}

      {showAddReservation && (

        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
          onClick={() =>
            setShowAddReservation(false)
          }
        >

          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal Header */}

            <div className="p-6 border-b border-gray-200 flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-gray-900">
                  Ajouter une réservation
                </h3>

                <p className="text-gray-500 mt-1">
                  Créer une réservation pour un client
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  setShowAddReservation(false)
                }
                className="p-2 rounded-lg hover:bg-gray-100"
              >

                <X className="w-5 h-5" />

              </button>

            </div>


            {/* Form */}

            <form
              onSubmit={
                handleAddReservation
              }
              className="p-6 space-y-8"
            >


              {/* ======================================================
                  RESERVATION
              ======================================================= */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Informations de réservation
                </h4>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                  {/* Agence départ */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Agence de départ
                    </label>

                    <select
                      name="pickup_agency"
                      value={
                        newReservation.pickup_agency
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                      <option value="">
                        Sélectionner une agence
                      </option>

                      <option value="Agadir">
                        Agadir
                      </option>

                      <option value="Inzegane">
                        Inzegane
                      </option>

                      <option value="Ait Melloul">
                        Ait Melloul
                      </option>

                      <option value="Dakhla">
                        Dakhla
                      </option>

                    </select>

                  </div>


                  {/* Agence retour */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Agence de retour
                    </label>

                    <select
                      name="return_agency"
                      value={
                        newReservation.return_agency
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                      <option value="">
                        Sélectionner une agence
                      </option>

                      <option value="Agadir">
                        Agadir
                      </option>

                      <option value="Inzegane">
                        Inzegane
                      </option>

                      <option value="Ait Melloul">
                        Ait Melloul
                      </option>

                      <option value="Dakhla">
                        Dakhla
                      </option>

                    </select>

                  </div>


                  {/* Date départ */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date de départ
                    </label>

                    <input
                      type="date"
                      name="pickup_date"
                      value={
                        newReservation.pickup_date
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Heure départ */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Heure de départ
                    </label>

                    <input
                      type="time"
                      name="pickup_time"
                      value={
                        newReservation.pickup_time
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Date retour */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date de retour
                    </label>

                    <input
                      type="date"
                      name="return_date"
                      min={
                        newReservation.pickup_date ||
                        undefined
                      }
                      value={
                        newReservation.return_date
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Heure retour */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Heure de retour
                    </label>

                    <input
                      type="time"
                      name="return_time"
                      value={
                        newReservation.return_time
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>

                </div>

              </div>


              {/* ======================================================
                  VEHICLE
              ======================================================= */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Informations du véhicule
                </h4>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                  {/* Vehicle */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Véhicule
                    </label>

                    <input
                      type="text"
                      name="car_name"
                      value={
                        newReservation.car_name
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      placeholder="Ex: Dacia Logan"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Price */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix par jour (MAD)
                    </label>

                    <input
                      type="number"
                      name="price_per_day"
                      value={
                        newReservation.price_per_day
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      min="0"
                      step="0.01"
                      placeholder="Ex: 300"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>

                </div>


                {/* Calculation */}

                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">


                  {/* Days */}

                  <div className="bg-gray-50 rounded-xl p-4">

                    <p className="text-sm text-gray-500">
                      Nombre de jours
                    </p>

                    <p className="text-xl font-bold text-gray-900 mt-1">
                      {newReservationDays}
                    </p>

                  </div>


                  {/* Price */}

                  <div className="bg-gray-50 rounded-xl p-4">

                    <p className="text-sm text-gray-500">
                      Prix / jour
                    </p>

                    <p className="text-xl font-bold text-gray-900 mt-1">
                      {newReservationPrice.toFixed(2)}
                      {" "}MAD
                    </p>

                  </div>


                  {/* Total */}

                  <div className="bg-blue-50 rounded-xl p-4">

                    <p className="text-sm text-blue-600">
                      Montant Total
                    </p>

                    <p className="text-xl font-bold text-blue-700 mt-1">
                      {newReservationTotal.toFixed(2)}
                      {" "}MAD
                    </p>

                  </div>

                </div>

              </div>


              {/* ======================================================
                  CLIENT
              ======================================================= */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Informations du client
                </h4>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                  {/* Full name */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet
                    </label>

                    <input
                      type="text"
                      name="full_name"
                      value={
                        newReservation.full_name
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Email */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={
                        newReservation.email
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Phone */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={
                        newReservation.phone
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* CIN / Passport */}

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      N° CIN / Passeport
                    </label>

                    <input
                      type="text"
                      name="identity_number"
                      value={
                        newReservation.identity_number
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>


                  {/* Address */}

                  <div className="md:col-span-2">

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adresse
                    </label>

                    <input
                      type="text"
                      name="address"
                      value={
                        newReservation.address
                      }
                      onChange={
                        handleNewReservationChange
                      }
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                  </div>

                </div>

              </div>


              {/* ======================================================
                  FORM BUTTONS
              ======================================================= */}

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">


                <button
                  type="button"
                  onClick={() =>
                    setShowAddReservation(false)
                  }
                  className="px-5 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >

                  Annuler

                </button>


                <button
                  type="submit"
                  disabled={
                    addingReservation
                  }
                  className="px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >

                  {addingReservation
                    ? "Ajout en cours..."
                    : "Ajouter la réservation"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* ================================================================
          DETAILS MODAL
      ================================================================= */}

      {showDetails &&
        selectedReservation && (

        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
          onClick={() =>
            setShowDetails(false)
          }
        >

          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="p-6 border-b border-gray-200 flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-gray-900">
                  Détails de la Réservation
                </h3>

                <p className="text-gray-500 mt-1">

                  RES-
                  {String(
                    selectedReservation.id
                  ).padStart(3, "0")}

                </p>

              </div>


              <button
                onClick={() =>
                  setShowDetails(false)
                }
                className="p-2 rounded-lg hover:bg-gray-100"
              >

                <X className="w-5 h-5" />

              </button>

            </div>


            <div className="p-6 space-y-6">


              {/* Client */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Informations Client
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <InfoBox
                    label="Nom complet"
                    value={
                      selectedReservation.full_name
                    }
                  />

                  <InfoBox
                    label="Téléphone"
                    value={
                      selectedReservation.phone
                    }
                  />

                  <InfoBox
                    label="Email"
                    value={
                      selectedReservation.email
                    }
                  />

                  <InfoBox
                    label="CIN / Passeport"
                    value={
                      selectedReservation.identity_number
                    }
                  />

                  <InfoBox
                    label="Adresse"
                    value={
                      selectedReservation.address
                    }
                  />

                </div>

              </div>


              {/* Vehicle */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Informations Véhicule
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <InfoBox
                    label="Véhicule"
                    value={
                      selectedReservation.car_name
                    }
                    blue
                  />

                  <InfoBox
                    label="Prix / jour"
                    value={`${Number(
                      selectedReservation.price_per_day
                    ).toFixed(2)} MAD`}
                    blue
                  />

                </div>

              </div>


              {/* Reservation */}

              <div>

                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Informations Réservation
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <InfoBox
                    label="Date départ"
                    value={`${selectedReservation.pickup_date} à ${selectedReservation.pickup_time}`}
                  />

                  <InfoBox
                    label="Date retour"
                    value={`${selectedReservation.return_date} à ${selectedReservation.return_time}`}
                  />

                  <InfoBox
                    label="Agence départ"
                    value={
                      selectedReservation.pickup_agency
                    }
                  />

                  <InfoBox
                    label="Agence retour"
                    value={
                      selectedReservation.return_agency
                    }
                  />

                  <InfoBox
                    label="Durée"
                    value={`${selectedReservation.total_days} jour(s)`}
                  />

                </div>

              </div>


              {/* Total */}

              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl">

                <p className="text-sm opacity-90">
                  Montant Total
                </p>

                <p className="text-4xl font-bold mt-1">

                  {Number(
                    selectedReservation.total_amount
                  ).toFixed(2)}

                  {" "}MAD

                </p>

              </div>


              {/* Buttons */}

              <div className="flex gap-3">

                {selectedReservation.status ===
                  "confirmed" && (

                  <button
                    onClick={() =>
                      printRentalContract(
                        selectedReservation
                      )
                    }
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
                  >

                    <Printer className="w-5 h-5" />

                    Imprimer le contrat

                  </button>

                )}


                <button
                  onClick={() =>
                    setShowDetails(false)
                  }
                  className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300"
                >

                  Fermer

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}


/*
|--------------------------------------------------------------------------
| Info Box
|--------------------------------------------------------------------------
*/

function InfoBox({
  label,
  value,
  blue = false,
}: {
  label: string;
  value: string;
  blue?: boolean;
}) {

  return (

    <div
      className={`p-4 rounded-xl ${
        blue
          ? "bg-blue-50"
          : "bg-gray-50"
      }`}
    >

      <p className="text-sm text-gray-500 mb-1">
        {label}
      </p>

      <p className="font-semibold text-gray-900">
        {value || "—"}
      </p>

    </div>

  );
}