<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdminCredential extends Model
{
    protected $table = 'admin_credentials';

    protected $primaryKey = 'id';

    public $timestamps = false;

    protected $fillable = [
        'admin_id',
        'login_email',
        'password',
    ];

    protected $hidden = [
        'password',
    ];

    public function admin()
    {
        return $this->belongsTo(
            Admin::class,
            'admin_id',
            'id'
        );
    }
}
