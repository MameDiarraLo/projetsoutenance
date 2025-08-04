<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\Utilisateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use App\Models\Simulation;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\Telechargement;
use App\Models\Commentaire;


class UtilisateurController extends Controller
{


 

public function register(Request $request)
{
    $request->validate([
        'nom' => ['required', 'regex:/^[A-Za-zÀ-ÿ\s\-]+$/u'],
        'prenom' => ['required', 'regex:/^[A-Za-zÀ-ÿ\s\-]+$/u'],
        'email' => 'required|email|unique:utilisateurs,email',
        'motpass' => 'required|min:6',
        'adresse' => 'required|string|max:255',
        'telephone' => ['required', 'regex:/^\d{9}$/'], // exactement 9 chiffres
        'datenaiss' => 'required|date', // doit être une date valide
    ]);

    $user = Utilisateur::create([
        'nom' => $request->nom,
        'prenom' => $request->prenom,
        'email' => $request->email,
        'profil' => 'eleve',
        'motpass' => bcrypt($request->motpass),
        'adresse' => $request->adresse,
        'telephone' => $request->telephone,
        'datenaiss' => $request->datenaiss,
    ]);

    $token = JWTAuth::fromUser($user);

    return response()->json([
        'message' => 'Inscription réussie',
        'user' => $user,
        'token' => $token,
    ]);
}


    public function registerUseradmin(Request $request)
{  $request->validate([
        'nom' => ['required', 'regex:/^[A-Za-zÀ-ÿ\s\-]+$/u'],
        'prenom' => ['required', 'regex:/^[A-Za-zÀ-ÿ\s\-]+$/u'],
        'email' => 'required|email|unique:utilisateurs,email',
        'motpass' => 'required|min:6',
        'adresse' => 'required|string|max:255',
        'telephone' => ['required', 'regex:/^\d{9}$/'], // exactement 9 chiffres
        'datenaiss' => 'required|date', // doit être une date valide
    ]);

    $user = Utilisateur::create([
        'nom' => $request->nom,
        'prenom' => $request->prenom,
        'email' => $request->email,
        'profil' => 'eleve',
        'motpass' => bcrypt($request->motpass),
        'adresse' => $request->adresse,
        'telephone' => $request->telephone,
        'datenaiss' => $request->datenaiss,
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



    // 🔹 Voir les infos
    public function infos(Request $request)
    {
        $user = auth('api')->user();

        return response()->json([
            'nom' => $user->nom,
            'prenom' => $user->prenom,
            'email' => $user->email,
            'adresse' => $user->adresse,
            'telephone' => $user->telephone,
            'datenaiss' => $user->datenaiss,
            'profil' => $user->profil,
        ]);
    }




    public function updateInfos(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'adresse' => 'nullable|string|max:255',
            'telephone' => 'nullable|string|max:20',
            'email' => 'required|email|unique:utilisateurs,email,' . auth('api')->id(),
            'datenaiss' => 'nullable|date',
            'profil' => 'nullable|string|max:255',
        ]);

        $user = \App\Models\Utilisateur::find(auth('api')->id()); // 🔥 ici on est sûr d’avoir une instance Eloquent

        $user->nom = $validated['nom'];
        $user->prenom = $validated['prenom'];
        $user->adresse = $validated['adresse'] ?? null;
        $user->telephone = $validated['telephone'] ?? null;
        $user->email = $validated['email'];
        $user->datenaiss = $validated['datenaiss'] ?? null;
        $user->profil = $validated['profil'] ?? null;

        $user->save(); // ✅ ne sera plus en erreur

        return response()->json(['message' => 'Informations mises à jour avec succès']);
    }



    public function updatePassword(Request $request)
    {
        $request->validate([
            'ancien_password' => 'required|string',
            'nouveau_password' => 'required|string|min:6|confirmed',
        ]);

        $user = \App\Models\Utilisateur::find(auth('api')->id()); // ✅ ici on est sûr d’avoir une instance valide

        if (!Hash::check($request->ancien_password, $user->motpass)) {
            return response()->json(['message' => 'Mot de passe actuel incorrect'], 403);
        }

        $user->motpass = Hash::make($request->nouveau_password); // ✅ bien écrit
        $user->save(); // ✅ plus d’erreur

        return response()->json(['message' => 'Mot de passe modifié avec succès']);
    }


    // Compte le nombre de notes de l'utilisateur connecté
    public function countNotes()
    {
        $userId = Auth::id(); // grâce à JWT, récupère l'ID de l'utilisateur connecté

        $count = Note::where('utilisateur_id', $userId)->count();

        return response()->json(['total' => $count]);
    }

    public function mesTelechargements()
    {
        $utilisateurId = Auth::id(); // L'utilisateur connecté

        $telechargements = Telechargement::with('cours')
            ->where('utilisateur_id', $utilisateurId)
            ->get()
            ->map(function ($t) {
                return [
                    'nom' => $t->cours->nom,
                    'chemin' => $t->cours && $t->cours->chemin
                        ? asset('storage/' . $t->cours->chemin) // important
                        : null,
                ];
            });

        return response()->json($telechargements);
    }

    public function index()
    {
        // Récupérer tous les utilisateurs sauf le mot de passe
        $utilisateurs = Utilisateur::select(
            'id',
            'nom',
            'prenom',
            'adresse',
            'telephone',
            'email',
            'datenaiss',
            'profil',
            'created_at',
            'updated_at'
        )->get();

        return response()->json($utilisateurs);
    }
    public function message(Request $request)
    {
        // Validation simple
        $request->validate([
            'message' => 'required|string|max:2000',
        ]);

        // Récupérer l'utilisateur connecté
        $user = Auth::user();

        // Créer le commentaire lié à l'utilisateur
        $commentaire = Commentaire::create([
            'message' => $request->message,
            'utilisateur_id' => $user->id,
        ]);

        return response()->json([
            'success' => true,
            'commentaire' => $commentaire,
        ], 201);
    }

    public function getMessages(Request $request)
    {
        // Récupérer les messages avec l'auteur (utilisateur)
        $messages = Commentaire::with('utilisateur')
            ->orderBy('created_at', 'desc')
            ->get();

        // Transformer pour ne retourner que les champs nécessaires
        $result = $messages->map(function ($msg) {
            return [
                'id' => $msg->id,
                'message' => $msg->message,
                'utilisateur_nom' => $msg->utilisateur->nom ?? 'Inconnu',
                'utilisateur_prenom' => $msg->utilisateur->prenom ?? '',
                'created_at' => $msg->created_at->toDateTimeString(),
            ];
        });

        return response()->json($result);
    }

    public function indexSimulation()
    {
        // Liste toutes les simulations avec leur utilisateur
        $simulations = Simulation::with('utilisateur')->get();

        return response()->json([
            'status' => 'success',
            'data' => $simulations
        ], 200);
    }


    public function update(Request $request, $id)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
            'chemin' => 'nullable|string|max:255',
        ]);

        $simulation = Simulation::find($id);

        if (!$simulation) {
            return response()->json(['message' => 'Simulation non trouvée.'], 404);
        }

        $simulation->update([
            'titre' => $request->titre,
            'description' => $request->description,
            'chemin' => $request->chemin,
        ]);

        return response()->json([
            'message' => 'Simulation mise à jour avec succès.',
            'simulation' => $simulation,
        ]);
    }

    public function destroy($id)
    {
        $simulation = Simulation::find($id);

        if (!$simulation) {
            return response()->json(['message' => 'Simulation non trouvée'], 404);
        }

        $simulation->delete(); // 👈 soft delete ici (pas de suppression réelle)

        return response()->json(['message' => 'Simulation supprimée avec succès (soft delete)']);
    }


    public function destroyUser($id)
    {
        $utilisateur = Utilisateur::find($id);

        if (!$utilisateur) {
            return response()->json(['message' => 'Utilisateur introuvable.'], 404);
        }

        $utilisateur->delete(); // suppression logique (remplit deleted_at)

        return response()->json(['message' => 'Utilisateur supprimé avec succès.']);
    }
    public function count()
    {
        $count = Utilisateur::count();
        return response()->json(['count' => $count]);
    }
    public function allsimuls()
    {
        // Récupère toutes les simulations avec l'utilisateur lié
        $simulations = Simulation::with('utilisateur')->get();

        return response()->json($simulations, 200);
    }

public function updateUserByAdmin(Request $request, $id)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'adresse' => 'nullable|string|max:255',
        'telephone' => 'nullable|string|max:20',
        'email' => 'required|email|unique:utilisateurs,email,' . $id,
        'datenaiss' => 'nullable|date',
        'profil' => 'nullable|string|max:255',
    ]);

    $user = \App\Models\Utilisateur::find($id);

    if (!$user) {
        return response()->json(['message' => 'Utilisateur non trouvé'], 404);
    }

    // ⚠️ Tu peux ici ajouter une vérification si l'utilisateur connecté est admin
    if (auth('api')->user()->profil !== 'admin') {
        return response()->json(['message' => 'Accès non autorisé'], 403);
    }

    $user->nom = $validated['nom'];
    $user->prenom = $validated['prenom'];
    $user->adresse = $validated['adresse'] ?? null;
    $user->telephone = $validated['telephone'] ?? null;
    $user->email = $validated['email'];
    $user->datenaiss = $validated['datenaiss'] ?? null;
    $user->profil = $validated['profil'] ?? null;

    $user->save();

    return response()->json(['message' => 'Utilisateur mis à jour avec succès']);
}


public function userfiltrer(Request $request)
{
    $search = $request->query('search');

    $query = Utilisateur::query();

    if ($search) {
        $query->where(function($q) use ($search) {
            $q->where('nom', 'like', $search . '%')
              ->orWhere('prenom', 'like', $search . '%');
        });
    }

    $utilisateurs = $query->get();

    return response()->json($utilisateurs);
}





}
