<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Favori;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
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

    public function getFavorisStats()
    {
        $stats = [
            [
                'nom' => 'Acide-Base',
                'nombre' => DB::table('mesfavoris')->where('chemin', '/unitysimulation')->count(),
            ],
            [
                'nom' => 'Métaux usuels',
                'nombre' => DB::table('mesfavoris')->where('chemin', '/simulmetaux')->count(),
            ],
            [
                'nom' => 'Hydrocarbures',
                'nombre' => DB::table('mesfavoris')->where('chemin', '/chapitrecarbure/experiencehydorcabure')->count(),
            ],
            [
                'nom' => 'Solution aqueuse',
                'nombre' => DB::table('mesfavoris')->where('chemin', '/chapitreAqueuse/simulsolution')->count(),
            ],
        ];

        // Trier du plus petit au plus grand
        usort($stats, fn($a, $b) => $a['nombre'] <=> $b['nombre']);

        return response()->json($stats);
    }


}
