import { useEffect, useState } from "react";
import { Eye, Trash2, CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

import {
  getContacts,
  markContactAsRead,
  deleteContact,
} from "../../api/api";

interface Message {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export default function MessagesPage() {
  const [showDetails, setShowDetails] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [selectedMessage, setSelectedMessage] =
    useState<Message | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] = useState(true);

  /**
   * =========================
   * LOAD MESSAGES
   * =========================
   */
  const loadMessages = async () => {
    try {
      setLoading(true);

      const data = await getContacts();

      setMessages(data);
    } catch (error) {
      console.error(
        "Erreur lors du chargement des messages :",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * =========================
   * INITIAL LOAD
   * =========================
   */
  useEffect(() => {
    loadMessages();
  }, []);

  /**
   * =========================
   * MARK AS READ
   * =========================
   */
  const handleMarkAsRead = async (id: number) => {
    try {
      await markContactAsRead(id);

      setMessages((currentMessages) =>
        currentMessages.map((msg) =>
          msg.id === id
            ? {
                ...msg,
                read: true,
              }
            : msg
        )
      );

      setSelectedMessage((current) =>
        current && current.id === id
          ? {
              ...current,
              read: true,
            }
          : current
      );
    } catch (error) {
      console.error(
        "Erreur lors de la modification du message :",
        error
      );
    }
  };

  /**
   * =========================
   * DELETE MESSAGE
   * =========================
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteContact(id);

      setMessages((currentMessages) =>
        currentMessages.filter(
          (msg) => msg.id !== id
        )
      );

      setShowDeleteConfirm(false);
      setSelectedMessage(null);
    } catch (error) {
      console.error(
        "Erreur lors de la suppression :",
        error
      );
    }
  };

  /**
   * =========================
   * UNREAD COUNT
   * =========================
   */
  const unreadCount = messages.filter(
    (msg) => !msg.read
  ).length;

  /**
   * =========================
   * FORMAT DATE
   * =========================
   */
  const formatDate = (date: string) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  return (
    <div className="space-y-8">

      {/* Header with Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            Messages de Contact
          </h3>

          <p className="text-gray-600 mt-1">
            Gérez les messages des clients
          </p>
        </div>

        <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-xl flex-shrink-0">
          <p className="text-sm font-medium">
            Messages non lus
          </p>

          <p className="text-3xl font-bold text-center">
            {unreadCount}
          </p>
        </div>

      </div>


      {/* Messages Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nom Complet
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Téléphone
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sujet
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>

              </tr>

            </thead>


            <tbody className="bg-white divide-y divide-gray-200">

              {loading ? (

                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    Chargement des messages...
                  </td>
                </tr>

              ) : messages.length === 0 ? (

                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    Aucun message de contact.
                  </td>
                </tr>

              ) : (

                messages.map((message) => (

                  <tr
                    key={message.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      !message.read
                        ? "bg-blue-50/30"
                        : ""
                    }`}
                  >

                    <td className="px-6 py-4 whitespace-nowrap">

                      {!message.read && (
                        <span className="w-3 h-3 bg-blue-600 rounded-full block"></span>
                      )}

                    </td>


                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {message.full_name}
                    </td>


                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {message.email}
                    </td>


                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {message.phone || "-"}
                    </td>


                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                      {message.subject}
                    </td>


                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(message.date)}
                    </td>


                    <td className="px-6 py-4 whitespace-nowrap text-sm">

                      <div className="flex gap-2">

                        {/* VIEW */}
                        <button
                          onClick={() => {
                            setSelectedMessage(message);
                            setShowDetails(true);

                            if (!message.read) {
                              handleMarkAsRead(message.id);
                            }
                          }}
                          className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                          title="Voir"
                        >
                          <Eye className="w-4 h-4" />
                        </button>


                        {/* MARK AS READ */}
                        {!message.read && (
                          <button
                            onClick={() =>
                              handleMarkAsRead(message.id)
                            }
                            className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                            title="Marquer comme lu"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}


                        {/* DELETE */}
                        <button
                          onClick={() => {
                            setSelectedMessage(message);
                            setShowDeleteConfirm(true);
                          }}
                          className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* Message Details Dialog */}
      <Dialog
        open={showDetails}
        onOpenChange={setShowDetails}
      >

        <DialogContent className="max-w-2xl">

          <DialogHeader>

            <DialogTitle className="text-2xl font-bold">
              Détails du Message
            </DialogTitle>

          </DialogHeader>


          {selectedMessage && (

            <div className="space-y-4">

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Nom complet
                  </p>

                  <p className="font-semibold text-gray-900">
                    {selectedMessage.full_name}
                  </p>
                </div>


                <div className="bg-gray-50 p-4 rounded-lg">

                  <p className="text-sm text-gray-600 mb-1">
                    Date
                  </p>

                  <p className="font-semibold text-gray-900">
                    {formatDate(selectedMessage.date)}
                  </p>

                </div>


                <div className="bg-gray-50 p-4 rounded-lg">

                  <p className="text-sm text-gray-600 mb-1">
                    Email
                  </p>

                  <p className="font-semibold text-gray-900">
                    {selectedMessage.email}
                  </p>

                </div>


                <div className="bg-gray-50 p-4 rounded-lg">

                  <p className="text-sm text-gray-600 mb-1">
                    Téléphone
                  </p>

                  <p className="font-semibold text-gray-900">
                    {selectedMessage.phone || "-"}
                  </p>

                </div>

              </div>


              <div className="bg-blue-50 p-4 rounded-lg">

                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Sujet
                </p>

                <p className="text-gray-900 font-medium">
                  {selectedMessage.subject}
                </p>

              </div>


              <div className="bg-gray-50 p-4 rounded-lg">

                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Message
                </p>

                <p className="text-gray-700 leading-relaxed">
                  {selectedMessage.message}
                </p>

              </div>


              <div className="flex gap-3">

                <button
                  onClick={() =>
                    setShowDetails(false)
                  }
                  className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Fermer
                </button>


                <button
                  onClick={() => {
                    window.location.href =
                      `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                  }}
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Répondre par email
                </button>

              </div>

            </div>

          )}

        </DialogContent>

      </Dialog>


      {/* Delete Confirmation Dialog */}
      <Dialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      >

        <DialogContent className="max-w-md">

          <DialogHeader>

            <DialogTitle className="text-2xl font-bold text-red-600">
              Confirmer la suppression
            </DialogTitle>

          </DialogHeader>


          <div className="space-y-4">

            <p className="text-gray-700">

              Êtes-vous sûr de vouloir supprimer ce message de{" "}

              <span className="font-semibold">
                {selectedMessage?.full_name}
              </span>

              ? Cette action est irréversible.

            </p>


            <div className="flex gap-3">

              <button
                onClick={() =>
                  setShowDeleteConfirm(false)
                }
                className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>


              <button
                onClick={() =>
                  selectedMessage &&
                  handleDelete(selectedMessage.id)
                }
                className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Supprimer
              </button>

            </div>

          </div>

        </DialogContent>

      </Dialog>

    </div>
  );
}