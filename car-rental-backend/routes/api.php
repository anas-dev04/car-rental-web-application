<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\ReservationController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\AuthController;


/*
|--------------------------------------------------------------------------
| User
|--------------------------------------------------------------------------
*/

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


/*
|--------------------------------------------------------------------------
| Reservations
|--------------------------------------------------------------------------
*/

/*
 * Website + Admin
 */
Route::post(
    '/reservations',
    [ReservationController::class, 'store']
);


/*
 * Admin - active reservations
 */
Route::get(
    '/reservations',
    [ReservationController::class, 'index']
);
Route::get(
    '/dashboard',
    [ReservationController::class, 'dashboard']
);

/*
 * Admin - delete
 */
Route::delete(
    '/reservations/{id}',
    [ReservationController::class, 'destroy']
);


/*
 * Admin - confirm
 */
Route::put(
    '/reservations/{id}/confirm',
    [ReservationController::class, 'confirm']
);


/*
 * Admin - terminate
 */
Route::put(
    '/reservations/{id}/terminate',
    [ReservationController::class, 'terminate']
);


/*
 * Admin - history
 */
Route::get(
    '/reservations/history',
    [ReservationController::class, 'history']
);


/*
|--------------------------------------------------------------------------
| Contact
|--------------------------------------------------------------------------
*/

Route::post(
    '/contacts',
    [ContactController::class, 'store']
);

Route::get(
    '/contacts',
    [ContactController::class, 'index']
);

Route::put(
    '/contacts/{id}/read',
    [ContactController::class, 'markAsRead']
);

Route::delete(
    '/contacts/{id}',
    [ContactController::class, 'destroy']
);

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

Route::post(
    '/login',
    [AuthController::class, 'login']
);

Route::get(
    '/me',
    [AuthController::class, 'me']
);

Route::put(
    '/profile',
    [AuthController::class, 'updateProfile']
);

Route::put(
    '/change-password',
    [AuthController::class, 'changePassword']
);

Route::post(
    '/logout',
    [AuthController::class, 'logout']
);
