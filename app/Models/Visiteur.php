<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visiteur extends Model
{
    
    protected $table = 'visiteurs';

    protected $fillable = [
        'session_id',
        'ip_address',
        'user_agent',
        'route',  
    ];
}
