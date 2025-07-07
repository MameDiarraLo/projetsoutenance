<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favori extends Model
{
    protected $table = 'mesfavoris'; // si tu as nommé ta table 'mesfavoris'
  protected $fillable = [
        'utilisateur_id',
        'chemin',
    ];
  // Relation vers l'utilisateur (optionnel)
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class);
    }
}
