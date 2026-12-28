<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * =========================
     * CREATE CONTACT MESSAGE
     * =========================
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $contact = Contact::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Message envoyé avec succès.',
            'data' => $contact,
        ], 201);
    }


    /**
     * =========================
     * GET ALL CONTACT MESSAGES
     * =========================
     */
    public function index()
    {
        $contacts = Contact::orderByDesc('date')->get();

        return response()->json([
            'success' => true,
            'contacts' => $contacts,
        ]);
    }


    /**
     * =========================
     * MARK MESSAGE AS READ
     * =========================
     */
    public function markAsRead($id)
    {
        $contact = Contact::findOrFail($id);

        $contact->read = true;
        $contact->save();

        return response()->json([
            'success' => true,
            'message' => 'Message marqué comme lu.',
            'contact' => $contact,
        ]);
    }


    /**
     * =========================
     * DELETE MESSAGE
     * =========================
     */
    public function destroy($id)
    {
        $contact = Contact::findOrFail($id);

        $contact->delete();

        return response()->json([
            'success' => true,
            'message' => 'Message supprimé avec succès.',
        ]);
    }
}
