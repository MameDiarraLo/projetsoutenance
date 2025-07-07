<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\Utilisateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use App\Models\Simulation;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Validator;


class UtilisateurController extends Controller
{


    public function register(Request $request)
    {
        $request->validate([
            'nom' => 'required',
            'prenom' => 'required',
            'email' => 'required|email|unique:utilisateurs,email',
            'motpass' => 'required|min:6',
            'profil' => 'required|in:eleve,prof,admin',
        ]);

        $user = Utilisateur::create([
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'email' => $request->email,
            'profil' => $request->profil,
            'motpass' => bcrypt($request->motpass),
        ]);

        $token = JWTAuth::fromUser($user);

        return response()->json([
            'message' => 'Inscription réussie',
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function login(Request $request)
    {
        $credentials = $request->only('email', 'motpass');

        if (!$token = auth('api')->attempt(['email' => $credentials['email'], 'password' => $credentials['motpass']])) {
            return response()->json(['message' => 'Identifiants invalides'], 401);
        }

        return response()->json([
            'message' => 'Connexion réussie',
            'user' => auth('api')->user(),
            'token' => $token,
        ]);
    }



    public function me()
    {
        return response()->json(auth('api')->user());
    }

    public function logout()
    {
        auth('api')->logout();
        return response()->json(['message' => 'Déconnexion réussie']);
    }




    public function store(Request $request)
    {
        Log::info('SimulationController@store appelée');

        try {
            Log::info('Début traitement formulaire');

            $request->validate([
                'titre' => 'required|string|max:255',
                'zip' => 'required|mimes:zip|max:204800', // 200 Mo
                'utilisateur_id' => 'required|exists:utilisateurs,id',
                'description' => 'nullable|string',
            ]);

            $titre = $request->input('titre');
            $description = $request->input('description');
            $userId = $request->input('utilisateur_id');
            $zip = $request->file('zip');

            $nomDossier = str_replace(' ', '_', strtolower($titre));
            $destinationPath = storage_path("app/public/simulations/$nomDossier");

            if (!file_exists($destinationPath)) {
                mkdir($destinationPath, 0755, true);
                Log::info("Dossier créé : $destinationPath");
            } else {
                Log::info("Dossier existant : $destinationPath");
            }

            $zipArchive = new \ZipArchive;
            if ($zipArchive->open($zip->getRealPath()) === TRUE) {
                $zipArchive->extractTo($destinationPath);
                $zipArchive->close();
                Log::info("ZIP décompressé avec succès dans $destinationPath");
            } else {
                Log::error("Échec de la décompression du fichier ZIP");
                return response()->json(['error' => 'Échec de la décompression.'], 500);
            }

            $simulation = Simulation::create([
                'titre' => $titre,
                'description' => $description,
                'chemin' => "/storage/simulations/$nomDossier/index.html",
                'utilisateur_id' => $userId,
            ]);

            Log::info("Simulation enregistrée avec l'ID : " . $simulation->id);

            return response()->json([
                'message' => 'Simulation ajoutée avec succès.',
                'simulation' => $simulation
            ]);
        } catch (\Exception $e) {
            Log::error('Erreur : ' . $e->getMessage());
            return response()->json(['error' => 'Erreur serveur'], 500);
        }
    }
    public function storeNOtes(Request $request)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
        ]);

        $note = Note::create([
            'titre' => $request->titre,
            'description' => $request->description,
            'utilisateur_id' => auth('api')->id(),
        ]);

        return response()->json($note, 201);
    }

  public function mesNotes()
{
    $user = auth('api')->user();

    if (!$user) {
        return response()->json(['message' => 'Utilisateur non authentifié'], 401);
    }

    return response()->json($user->notes);
}

}
