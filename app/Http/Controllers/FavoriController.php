<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Favori;
use Illuminate\Support\Facades\Auth;

class FavoriController extends Controller
{
    public function toggle(Request $request)
{
    $request->validate([
        'chemin' => 'required|string',
    ]);

    $userId = Auth::id();
    $chemin = $request->chemin;

    $favori = Favori::where('utilisateur_id', $userId)
                    ->where('chemin', $chemin)
                    ->first();

    if ($favori) {
        // Favori existe => on supprime
        $favori->delete();

        return response()->json([
            'message' => 'Favori retiré.',
            'favori' => false
        ], 200);
    } else {
        // Favori n'existe pas => on crée
        $nouveauFavori = Favori::create([
            'utilisateur_id' => $userId,
            'chemin' => $chemin,
        ]);

        return response()->json([
            'message' => 'Favori ajouté.',
            'favori' => true,
            'favori_data' => $nouveauFavori
        ], 201);
    }
}


  public function liste(Request $request)
{
    $user = $request->user(); // utilisateur connecté
    $favoris = Favori::where('utilisateur_id', $user->id)->get();
    return response()->json($favoris);
}

}
