<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Simulation extends Model
{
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
