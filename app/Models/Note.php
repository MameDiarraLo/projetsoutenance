<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
   protected $fillable = ['titre', 'description', 'utilisateur_id'];  
   
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class);
    }
}
