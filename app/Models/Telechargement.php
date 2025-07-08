<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Telechargement extends Model
{
    use HasFactory;

    // Pas besoin de $timestamps = false, on garde les timestamps Laravel

    protected $fillable = [
        'utilisateur_id',
        'courspdf_id',
    ];

    // 🔗 Relation avec l'utilisateur
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'utilisateur_id');
    }

    // 🔗 Relation avec le cours
    public function cours()
    {
        return $this->belongsTo(CoursPdf::class, 'courspdf_id');
    }
}
