<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Simulation extends Model
{
        use SoftDeletes;
    protected $fillable = [
        'titre',
        'description',
        'chemin',
        'utilisateur_id',
    ];
       // Relation : une simulation appartient à un utilisateur (admin)
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class);
    }
}
