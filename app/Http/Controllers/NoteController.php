<?php

namespace App\Http\Controllers;
use App\Models\Commentaire;

use Illuminate\Http\Request;
use App\Models\Visiteur;
use App\Models\Note;
use Illuminate\Support\Facades\DB;
use Tymon\JWTAuth\Facades\JWTAuth;

class NoteController extends Controller
{
    
    
public function track(Request $request)
{
    // Ici session_id joue le rôle de visitor_id (identifiant unique du visiteur pendant sa session)
    $sessionId = $request->session()->getId();

    if (!Visiteur::where('session_id', $sessionId)->where('route', $request->route)->exists()) {
        Visiteur::create([
            'session_id' => $sessionId,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'route' => $request->route
        ]);
    }

    return response()->json(['status' => 'ok']);
}


public function getVisitsCountByRoute()
{
    $counts = DB::table('visiteurs')
        ->select('route', DB::raw('count(*) as total_visits'))
        ->groupBy('route')
        ->get();

    return response()->json($counts);
}


    public function compterAccueil()
    {
        $nombre = Visiteur::where('route', '/')->count();

        return response()->json([
            'total' => $nombre
        ]);
    }

    public function index()
    {
        $commentaires = Commentaire::with('utilisateur')->orderByDesc('created_at')->get();
        return response()->json($commentaires);
    }

// ✅ Nombre de messages non lus
    public function countNonLus()
    {
        $count = Commentaire::where('lu', false)->count();
        return response()->json(['non_lus' => $count]);
    }

      // ✅ Marquer un message comme lu
    public function markAsRead($id)
    {
        $commentaire = Commentaire::findOrFail($id);
        $commentaire->update(['lu' => true]);

        return response()->json(['message' => 'Commentaire marqué comme lu.']);
    }
    public function markAllAsRead()
{
    Commentaire::where('lu', false)->update(['lu' => true]);
    return response()->json(['message' => 'Tous les commentaires ont été marqués comme lus.']);
}
 public function destroynotesperson($id)
{
    $note = Note::findOrFail($id);

    // Récupérer l'utilisateur connecté via JWT
    $user = JWTAuth::parseToken()->authenticate();

    if ($note->utilisateur_id != $user->id) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $note->delete();

    return response()->json(['message' => 'Note supprimée avec succès']);
}


}