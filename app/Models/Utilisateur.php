<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Tymon\JWTAuth\Contracts\JWTSubject;
use App\Models\Note;


class Utilisateur extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    protected $table = 'utilisateurs';

    protected $fillable = [
        'nom',
        'prenom',
        'adresse',
        'telephone',
        'email',
        'datenaiss',
        'profil',
        'motpass',
    ];

    protected $hidden = [
        'motpass',
    ];

    public function getAuthPassword()
    {
        return $this->motpass;
    }

    // Méthodes obligatoires pour JWT
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }

    public function simulations()
    {
        return $this->hasMany(Simulation::class, 'utilisateur_id');
    }
    public function favoris()
    {
        return $this->hasMany(Favori::class, 'utilisateur_id');
    }

 public function notes()
{
    return $this->hasMany(Note::class, 'utilisateur_id');
}

public function coursPdf()
{
    return $this->hasMany(CoursPdf::class, 'utilisateur_id');
}


}
