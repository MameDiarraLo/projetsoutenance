<?php

namespace App\Http\Controllers;
use Illuminate\Validation\Rule;
use App\Models\CoursPdf;
use Illuminate\Support\Facades\Storage;   // ✅ pour gérer les fichiers
use Illuminate\Support\Facades\Validator; // ✅ pour la validation
use App\Models\Telechargement;
use Illuminate\Http\Request;
use App\Models\Note;
use App\Models\Simulation;
use Illuminate\Support\Facades\DB;

class CoursTelechargementController extends Controller
{
    

    public function store(Request $request)
{
    try {
        $validator = Validator::make($request->all(), [
            // 'matiere' => 'required|string|max:255',
            'nom' => [
                'required',
                'string',
                Rule::in(['acidebase', 'solutionaqueuse', 'metauxuseul', 'hydrocarbure']),
            ],
            'fichier' => 'required|file|mimes:pdf|max:10240',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Utilisateur non authentifié.'], 401);
        }

        $file = $request->file('fichier');
        $originalName = $file->getClientOriginalName();
        $safeName = preg_replace('/[^a-zA-Z0-9_\.-]/', '_', $originalName);

        if (Storage::disk('public')->exists('fichiers/' . $safeName)) {
            return response()->json(['message' => 'Ce fichier existe déjà.'], 409);
        }

        $chemin = $file->storeAs('fichiers', $safeName, 'public');

        $cours = CoursPdf::create([
            // 'matiere' => $request->matiere,
            'nom' => $request->nom,
            'chemin' => $chemin,
            'utilisateur_id' => $user->id,
        ]);

        return response()->json([
            'message' => 'Cours PDF ajouté avec succès.',
            'cours' => $cours,
        ], 201);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Erreur serveur : ' . $e->getMessage(),
        ], 500);
    }
}



    public function index()
    {
        $cours = CoursPdf::all();

        // Ajout de l'URL publique pour chaque cours
        $cours->transform(function ($item) {
            $item->url = asset('storage/' . $item->chemin);
            return $item;
        });

        return response()->json([
            'cours' => $cours
        ]);
    }
    
    public function enregistrer(Request $request, $id)
    {
        $user = $request->user(); // utilisateur connecté
        $cours = CoursPdf::findOrFail($id);

        // Enregistrement du téléchargement
        Telechargement::create([
            'utilisateur_id' => $user->id,
            'courspdf_id' => $cours->id,
        ]);

        return response()->json(['message' => 'Téléchargement enregistré.']);
    }
     // Liste tous les cours
    public function listercours()
    {
        // Si tu veux inclure l'utilisateur (admin) qui a ajouté chaque cours :
        $cours = CoursPdf::with('utilisateur')->get();

        return response()->json($cours);
    }


public function editCours($id)
{
    $cours = CoursPdf::find($id);

    if (!$cours) {
        return response()->json(['message' => 'Cours non trouvé'], 404);
    }

    return response()->json([
        // 'matiere' => $cours->matiere,
        'nom' => $cours->nom,
        'chemin' => $cours->chemin,
    ]);
}


public function updateCours(Request $request, $id)
{
    $cours = CoursPdf::find($id);

    if (!$cours) {
        return response()->json(['message' => 'Cours non trouvé'], 404);
    }

    // Mettre à jour les champs texte
    // $cours->matiere = $request->input('matiere');
    $cours->nom = $request->input('nom');

    // Si un nouveau fichier est envoyé
    if ($request->hasFile('chemin')) {
        $file = $request->file('chemin');

     
        if ($cours->chemin && Storage::disk('public')->exists($cours->chemin)) {
    Storage::disk('public')->delete($cours->chemin);
        }


        // Récupérer le nom original du fichier
        $originalName = $file->getClientOriginalName();

        // Nettoyer le nom si besoin (optionnel)
        $safeName = time() . '_' . preg_replace('/[^a-zA-Z0-9_\.-]/', '_', $originalName);

        // Stocker dans le dossier "fichiers" avec le nom original nettoyé
        $chemin = $file->storeAs('fichiers', $safeName, 'public');

        // Enregistrer le nouveau chemin
        $cours->chemin = $chemin;
    }

    $cours->save();

    return response()->json(['message' => 'Cours mis à jour avec succès']);
}


    public function chapitresTelechargements()
    {
        // Jointure entre courspdf et telechargements, groupement par nom, et comptage des téléchargements
        $result = CoursPdf::join('telechargements', 'courspdf.id', '=', 'telechargements.courspdf_id')
            ->select('courspdf.nom', DB::raw('COUNT(telechargements.id) as nombre'))
            ->groupBy('courspdf.nom')
            ->get();

        return response()->json($result);
    }
    
public function update(Request $request, $id)
{
    try {
        $note = Note::findOrFail($id);

        // Mise à jour des champs
        $note->titre = $request->input('titre');
        $note->description = $request->input('description');
        $note->save();

        return response()->json(['message' => 'Note mise à jour avec succès', 'note' => $note], 200);
    } catch (\Exception $e) {
        return response()->json(['error' => 'Erreur lors de la mise à jour : ' . $e->getMessage()], 500);
    }
}

 public function softDelete($id)
{
    $cours = CoursPdf::findOrFail($id);
    $cours->delete(); // soft delete automatique
    return response()->json(['message' => 'Cours supprimé avec succès.']);
}

public function coursfilter(Request $request)
    {
        $query = $request->input('q'); // paramètre ?q=nomDuCours

        $cours = CoursPdf::where('nom', 'like', '%' . $query . '%')->get();

        return response()->json($cours);
    }
      // Méthode de recherche
    public function search(Request $request)
    {
        $query = $request->input('q'); // le champ envoyé depuis React (clé: q)

        if ($query) {
            $simulations = Simulation::where('titre', 'like', '%' . $query . '%')->get();
        } else {
            $simulations = Simulation::all(); // si pas de recherche, tout renvoyer
        }

        return response()->json($simulations);
    }

}