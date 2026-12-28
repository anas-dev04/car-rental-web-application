<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Admin extends Model
{
    protected $table = 'admins';

    protected $primaryKey = 'id';

    protected $fillable = [
        'full_name',
        'email',
        'phone',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
    ];

    public function credentials()
    {
        return $this->hasOne(
            AdminCredential::class,
            'admin_id',
            'id'
        );
    }
}
