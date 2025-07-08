<?php

namespace App\Http\Controllers;

use App\Models\CoursPdf;
use Illuminate\Support\Facades\Storage;   // ✅ pour gérer les fichiers
use Illuminate\Support\Facades\Validator; // ✅ pour la validation
use App\Models\Telechargement;

use Illuminate\Http\Request;

class CoursTelechargementController extends Controller
{
    //     public function store(Request $request)
    // {
    //     try {
    //         $validator = Validator::make($request->all(), [
    //             'matiere' => 'required|string|max:255',
    //             'nom' => 'required|string|max:255',
    //             'fichier' => 'required|file|mimes:pdf|max:10240',
    //         ]);

    //         if ($validator->fails()) {
    //             return response()->json(['errors' => $validator->errors()], 422);
    //         }

    //         // Vérifier si l'utilisateur est authentifié
    //         $user = $request->user();
    //         if (!$user) {
    //             return response()->json(['message' => 'Utilisateur non authentifié.'], 401);
    //         }

    //         // Upload du fichier
    //         $file = $request->file('fichier');
    //         $chemin = $file->store('fichiers', 'public');

    //         // Vérifie s’il existe déjà un fichier avec le même chemin
    //         if (CoursPdf::where('chemin', $chemin)->exists()) {
    //             Storage::disk('public')->delete($chemin);
    //             return response()->json(['message' => 'Ce fichier existe déjà.'], 409);
    //         }

    //         // Création du cours
    //         $cours = CoursPdf::create([
    //             'matiere' => $request->matiere,
    //             'nom' => $request->nom,
    //             'chemin' => $chemin,
    //             'utilisateur_id' => $user->id, // Utilisation de l'utilisateur connecté
    //         ]);

    //         return response()->json([
    //             'message' => 'Cours PDF ajouté avec succès.',
    //             'cours' => $cours,
    //         ], 201);
    //     } catch (\Exception $e) {
    //         return response()->json([
    //             'message' => 'Erreur serveur : ' . $e->getMessage(),
    //         ], 500);
    //     }
    // }
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'matiere' => 'required|string|max:255',
                'nom' => 'required|string|max:255',
                'fichier' => 'required|file|mimes:pdf|max:10240',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 422);
            }

            // Vérifier si l'utilisateur est authentifié
            $user = $request->user();
            if (!$user) {
                return response()->json(['message' => 'Utilisateur non authentifié.'], 401);
            }

            // Upload du fichier en gardant le nom original
            $file = $request->file('fichier');
            $originalName = $file->getClientOriginalName(); // ex: acidebase.pdf

            // Optionnel : sécuriser le nom en supprimant espaces et caractères spéciaux
            $safeName = preg_replace('/[^a-zA-Z0-9_\.-]/', '_', $originalName);

            // Vérifier si le fichier existe déjà
            if (Storage::disk('public')->exists('fichiers/' . $safeName)) {
                return response()->json(['message' => 'Ce fichier existe déjà.'], 409);
            }

            // Stocker le fichier avec le nom original
            $chemin = $file->storeAs('fichiers', $safeName, 'public');

            // Création du cours
            $cours = CoursPdf::create([
                'matiere' => $request->matiere,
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

}
