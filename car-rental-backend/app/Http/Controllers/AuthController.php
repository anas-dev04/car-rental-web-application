<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\AdminCredential;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Login Admin
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $credential = AdminCredential::where(
            'login_email',
            $validated['email']
        )->first();

        if (
            !$credential ||
            !Hash::check(
                $validated['password'],
                $credential->password
            )
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Email ou mot de passe incorrect.',
            ], 401);
        }

        $admin = Admin::find($credential->admin_id);

        if (!$admin) {
            return response()->json([
                'success' => false,
                'message' => 'Administrateur introuvable.',
            ], 404);
        }

        /*
        |--------------------------------------------------------------------------
        | Session
        |--------------------------------------------------------------------------
        */

        $request->session()->regenerate();

        $request->session()->put(
            'admin_id',
            $admin->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Connexion réussie.',
            'admin' => [
                'id' => $admin->id,
                'name' => $admin->full_name,
                'email' => $admin->email,
                'phone' => $admin->phone,
            ],
        ], 200);
    }


    /**
     * Get authenticated admin
     */
    public function me(Request $request)
    {
        if (!$request->session()->has('admin_id')) {
            return response()->json([
                'authenticated' => false,
                'message' => 'Non authentifié.',
            ], 401);
        }

        $adminId = $request->session()->get('admin_id');

        $admin = Admin::find($adminId);

        if (!$admin) {
            $request->session()->invalidate();

            return response()->json([
                'authenticated' => false,
                'message' => 'Administrateur introuvable.',
            ], 401);
        }

        return response()->json([
            'authenticated' => true,
            'admin' => [
                'id' => $admin->id,
                'name' => $admin->full_name,
                'email' => $admin->email,
                'phone' => $admin->phone,
            ],
        ], 200);
    }


    /**
     * Update Admin Profile
     */
    public function updateProfile(Request $request)
    {
        if (!$request->session()->has('admin_id')) {
            return response()->json([
                'success' => false,
                'message' => 'Non authentifié.',
            ], 401);
        }

        $adminId = $request->session()->get('admin_id');

        $admin = Admin::find($adminId);

        if (!$admin) {
            return response()->json([
                'success' => false,
                'message' => 'Administrateur introuvable.',
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Update admins table
        |--------------------------------------------------------------------------
        */

        $admin->full_name = $validated['name'];
        $admin->email = $validated['email'];
        $admin->phone = $validated['phone'] ?? null;

        $admin->save();

        /*
        |--------------------------------------------------------------------------
        | Keep login email synchronized
        |--------------------------------------------------------------------------
        */

        $credential = AdminCredential::where(
            'admin_id',
            $admin->id
        )->first();

        if ($credential) {
            $credential->login_email = $validated['email'];
            $credential->save();
        }

        return response()->json([
            'success' => true,
            'message' => 'Profil mis à jour avec succès.',
            'admin' => [
                'id' => $admin->id,
                'name' => $admin->full_name,
                'email' => $admin->email,
                'phone' => $admin->phone,
            ],
        ], 200);
    }


    /**
     * Change Admin Password
     */
    public function changePassword(Request $request)
    {
        if (!$request->session()->has('admin_id')) {
            return response()->json([
                'success' => false,
                'message' => 'Non authentifié.',
            ], 401);
        }

        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:6',
            'new_password_confirmation' => 'required|string',
        ]);

        if (
            $validated['new_password'] !==
            $validated['new_password_confirmation']
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Les mots de passe ne correspondent pas.',
            ], 422);
        }

        $adminId = $request->session()->get('admin_id');

        $credential = AdminCredential::where(
            'admin_id',
            $adminId
        )->first();

        if (!$credential) {
            return response()->json([
                'success' => false,
                'message' => 'Compte administrateur introuvable.',
            ], 404);
        }

        /*
        |--------------------------------------------------------------------------
        | Check current password
        |--------------------------------------------------------------------------
        */

        if (
            !Hash::check(
                $validated['current_password'],
                $credential->password
            )
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Le mot de passe actuel est incorrect.',
            ], 422);
        }

        /*
        |--------------------------------------------------------------------------
        | Save new password
        |--------------------------------------------------------------------------
        */

        $credential->password = Hash::make(
            $validated['new_password']
        );

        $credential->save();

        return response()->json([
            'success' => true,
            'message' => 'Mot de passe modifié avec succès.',
        ], 200);
    }


    /**
     * Logout Admin
     */
    public function logout(Request $request)
    {
        $request->session()->forget('admin_id');

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ], 200);
    }
}
