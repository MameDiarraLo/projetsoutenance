<?php



namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes; // <-- Ajoute ceci


class CoursPdf extends Model
{
     use HasFactory, SoftDeletes; 
    use HasFactory;

    protected $table = 'courspdf';

    protected $fillable = [
        // 'matiere',
        'chemin',
        'nom',
        'utilisateur_id',
    ];

    // Relation vers l’admin qui a ajouté ce cours
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'utilisateur_id');
    }

    public function telechargements()
{
    return $this->hasMany(Telechargement::class, 'courspdf_id');
}

}

