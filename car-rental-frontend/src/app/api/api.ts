const API_URL = "http://localhost:8000/api";

/**
 * =========================
 * CREATE RESERVATION
 * =========================
 */
export async function createReservation(data: any) {
  const response = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Erreur lors de la réservation"
    );
  }

  return result;
}


/**
 * =========================
 * GET ACTIVE RESERVATIONS
 * =========================
 */
export async function getReservations() {
  const response = await fetch(`${API_URL}/reservations`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors du chargement des réservations"
    );
  }

  return result.reservations;
}

/**
 * =========================
 * GET DASHBOARD DATA
 * =========================
 */
export async function getDashboardData() {
  const response = await fetch(`${API_URL}/dashboard`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors du chargement du tableau de bord"
    );
  }

  return result;
}

/**
 * =========================
 * DELETE RESERVATION
 * =========================
 */
export async function deleteReservation(id: number) {
  const response = await fetch(
    `${API_URL}/reservations/${id}`,
    {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la suppression"
    );
  }

  return result;
}


/**
 * =========================
 * CONFIRM RESERVATION
 * pending -> confirmed
 * =========================
 */
export async function confirmReservationApi(id: number) {
  const response = await fetch(
    `${API_URL}/reservations/${id}/confirm`,
    {
      method: "PUT",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la confirmation"
    );
  }

  return result.reservation;
}


/**
 * =========================
 * TERMINATE RESERVATION
 * confirmed -> completed
 * =========================
 */
export async function terminateReservationApi(id: number) {
  const response = await fetch(
    `${API_URL}/reservations/${id}/terminate`,
    {
      method: "PUT",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la terminaison"
    );
  }

  return result.reservation;
}


/**
 * =========================
 * HISTORY
 * completed reservations
 * =========================
 */
export async function getReservationHistory() {
  const response = await fetch(
    `${API_URL}/reservations/history`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors du chargement de l'historique"
    );
  }

  return result.reservations;
}
/**
 * =========================
 * CREATE CONTACT MESSAGE
 * =========================
 */
export async function createContact(data: any) {
  const response = await fetch(`${API_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Erreur lors de l'envoi du message"
    );
  }

  return result;
}


/**
 * =========================
 * GET CONTACT MESSAGES
 * =========================
 */
export async function getContacts() {
  const response = await fetch(`${API_URL}/contacts`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors du chargement des messages"
    );
  }

  return result.contacts;
}


/**
 * =========================
 * MARK CONTACT AS READ
 * =========================
 */
export async function markContactAsRead(id: number) {
  const response = await fetch(
    `${API_URL}/contacts/${id}/read`,
    {
      method: "PUT",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la modification du message"
    );
  }

  return result.contact;
}


/**
 * =========================
 * DELETE CONTACT MESSAGE
 * =========================
 */
export async function deleteContact(id: number) {
  const response = await fetch(
    `${API_URL}/contacts/${id}`,
    {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la suppression du message"
    );
  }

  return result;
}
/**
 * =========================
 * LOGIN ADMIN
 * =========================
 */
export async function loginAdmin(
  email: string,
  password: string
) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",

    credentials: "include",

    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },

    body: JSON.stringify({
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Email ou mot de passe incorrect"
    );
  }

  return result;
}


/**
 * =========================
 * CHECK AUTH
 * =========================
 */
export async function checkAuth() {
  try {
    const response = await fetch(`${API_URL}/me`, {
      method: "GET",

      credentials: "include",

      headers: {
        Accept: "application/json",
      },
    });

    return response.ok;
  } catch (error) {
    console.error("checkAuth error:", error);

    return false;
  }
}
/**
 * =========================
 * GET CURRENT ADMIN
 * =========================
 */
export async function getCurrentAdmin() {
  const response = await fetch(`${API_URL}/me`, {
    method: "GET",

    credentials: "include",

    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Impossible de récupérer les informations administrateur"
    );
  }

  return result.admin;
}


/**
 * =========================
 * UPDATE ADMIN PROFILE
 * =========================
 */
export async function updateAdminProfile(data: {
  name: string;
  email: string;
  phone: string;
}) {
  const response = await fetch(`${API_URL}/profile`, {
    method: "PUT",

    credentials: "include",

    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },

    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la mise à jour du profil"
    );
  }

  return result;
}


/**
 * =========================
 * CHANGE ADMIN PASSWORD
 * =========================
 */
export async function changeAdminPassword(data: {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}) {
  const response = await fetch(
    `${API_URL}/change-password`,
    {
      method: "PUT",

      credentials: "include",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors du changement de mot de passe"
    );
  }

  return result;
}


/**
 * =========================
 * LOGOUT ADMIN
 * =========================
 */
export async function logoutAdmin() {
  const response = await fetch(`${API_URL}/logout`, {
    method: "POST",

    credentials: "include",

    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Erreur lors de la déconnexion"
    );
  }

  return result;
}
