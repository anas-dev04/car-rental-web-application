<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $table = 'reservations';

    protected $fillable = [
        'pickup_agency',
        'return_agency',

        'pickup_date',
        'pickup_time',

        'return_date',
        'return_time',

        'car_name',
        'price_per_day',
        'total_days',
        'total_amount',

        'full_name',
        'email',
        'phone',
        'identity_number',
        'address',

        'status',
    ];

}
