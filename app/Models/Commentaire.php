<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class Commentaire extends Model
{
     use HasFactory;

    protected $table = 'commentaires';

    protected $fillable = [
        'message',
        'utilisateur_id',
        'lu',   
    ];

    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'utilisateur_id');
    }
}
