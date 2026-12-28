<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    /**
     * =========================
     * GET ACTIVE RESERVATIONS
     * =========================
     *
     * pending
     * confirmed
     */
    public function index()
    {
        $reservations = Reservation::whereIn('status', [
            'pending',
            'confirmed',
        ])
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'reservations' => $reservations,
        ]);
    }


    /**
     * =========================
     * CREATE RESERVATION
     * =========================
     *
     * Used by:
     * - Website
     * - Admin Dashboard
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'pickup_agency' => 'required|string|max:100',
            'return_agency' => 'required|string|max:100',

            'pickup_date' => 'required|date',
            'pickup_time' => 'required',

            'return_date' => 'required|date|after_or_equal:pickup_date',
            'return_time' => 'required',

            'car_name' => 'required|string|max:150',

            'price_per_day' => 'required|numeric|min:0',
            'total_days' => 'required|integer|min:1',
            'total_amount' => 'required|numeric|min:0',

            'full_name' => 'required|string|max:150',
            'email' => 'required|email|max:150',
            'phone' => 'required|string|max:30',
            'identity_number' => 'required|string|max:100',
            'address' => 'required|string|max:255',
        ]);

        /*
         * New reservations always start as pending.
         */
        $validated['status'] = 'pending';

        $reservation = Reservation::create($validated);

        return response()->json([
            'message' => 'Réservation créée avec succès',
            'reservation' => $reservation,
        ], 201);
    }


    /**
     * =========================
     * DELETE RESERVATION
     * =========================
     */
    public function destroy($id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'message' => 'Réservation introuvable',
            ], 404);
        }

        $reservation->delete();

        return response()->json([
            'message' => 'Réservation supprimée avec succès',
        ]);
    }


    /**
     * =========================
     * CONFIRM RESERVATION
     * pending -> confirmed
     * =========================
     */
    public function confirm($id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'message' => 'Réservation introuvable',
            ], 404);
        }

        if ($reservation->status !== 'pending') {
            return response()->json([
                'message' => 'Cette réservation ne peut pas être confirmée.',
            ], 422);
        }

        $reservation->status = 'confirmed';
        $reservation->save();

        return response()->json([
            'message' => 'Réservation confirmée avec succès',
            'reservation' => $reservation->fresh(),
        ]);
    }


    /**
     * =========================
     * TERMINATE RESERVATION
     * confirmed -> completed
     * =========================
     */
    public function terminate($id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json([
                'message' => 'Réservation introuvable',
            ], 404);
        }

        if ($reservation->status !== 'confirmed') {
            return response()->json([
                'message' => 'Cette réservation ne peut pas être terminée.',
            ], 422);
        }

        $reservation->status = 'completed';
        $reservation->save();

        return response()->json([
            'message' => 'Réservation terminée avec succès',
            'reservation' => $reservation->fresh(),
        ]);
    }


    /**
     * =========================
     * HISTORY
     * =========================
     *
     * completed reservations
     */
    public function history()
    {
        $reservations = Reservation::where(
            'status',
            'completed'
        )
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'reservations' => $reservations,
        ]);
    }
        /**
     * =========================
     * DASHBOARD STATISTICS
     * =========================
     */
    public function dashboard()
    {
        $reservations = Reservation::orderByDesc('id')->get();

        $totalReservations = $reservations->count();

        $totalRevenue = $reservations->sum('total_amount');

        $now = now();

        $currentMonthRevenue = $reservations
            ->filter(function ($reservation) use ($now) {
                return $reservation->created_at
                    && $reservation->created_at->isSameMonth($now);
            })
            ->sum('total_amount');

        $previousMonthRevenue = $reservations
            ->filter(function ($reservation) use ($now) {
                return $reservation->created_at
                    && $reservation->created_at->isSameMonth(
                        $now->copy()->subMonth()
                    );
            })
            ->sum('total_amount');

        $trend = 0;

        if ($previousMonthRevenue > 0) {
            $trend = (
                ($currentMonthRevenue - $previousMonthRevenue)
                / $previousMonthRevenue
            ) * 100;
        } elseif ($currentMonthRevenue > 0) {
            $trend = 100;
        }

        return response()->json([
            'total_reservations' => $totalReservations,
            'total_revenue' => $totalRevenue,
            'current_month_revenue' => $currentMonthRevenue,
            'previous_month_revenue' => $previousMonthRevenue,
            'trend' => round($trend, 1),
            'reservations' => $reservations->take(5)->values(),
        ]);
    }
}
