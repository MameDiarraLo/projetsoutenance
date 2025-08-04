 <?php
 use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UtilisateurController;
use App\Http\Controllers\FavoriController;
use App\Http\Controllers\CoursTelechargementController;
use App\Http\Controllers\NoteController;

Route::post('/simulations', [ UtilisateurController::class, 'store']);

Route::middleware('auth:api')->get('/me', function (Request $request) { 
    return response()->json([
        'user' => $request->user(),
        'session_id' => $request->session()->getId(),
    ]);
});

Route::middleware('auth:api')->post('/logout', [UtilisateurController::class, 'logout']);
Route::post('/register', [UtilisateurController::class, 'register']);
Route::post('/login', [UtilisateurController::class, 'login']);

Route::middleware('auth:api')->post('/favori-toggle', [FavoriController::class, 'toggle']);
Route::middleware('auth:api')->get('/mes-favoris', [FavoriController::class, 'liste']);


Route::middleware('auth:api')->group(function () {
    Route::post('/notes', [UtilisateurController::class, 'storeNOtes']); // Ajouter une note
    Route::get('/mes-notes', [UtilisateurController::class, 'mesNotes']); // Voir ses propres notes
});
Route::middleware(['auth:api'])->put('/notes/{note}', [CoursTelechargementController::class, 'update']);


Route::middleware('auth:api')->group(function () {
    Route::post('/courspdf', [CoursTelechargementController::class, 'store']);
});


Route::get('/lescourspdf', [CoursTelechargementController::class, 'index']);

Route::middleware('auth:api')->post('/telecharger/{id}', [CoursTelechargementController::class, 'enregistrer']);

Route::middleware('auth:api')->prefix('utilisateur')->group(function () {
    Route::get('infos', [UtilisateurController::class, 'infos']);
    Route::put('update-infos', [UtilisateurController::class, 'updateInfos']);
    Route::put('update-password', [UtilisateurController::class, 'updatePassword']);
});

Route::middleware('auth:api')->get('/notes/count', [UtilisateurController::class, 'countNotes']);
Route::middleware('auth:api')->get('/mes-telechargements', [UtilisateurController::class, 'mesTelechargements']);

Route::middleware('auth:api')->get('/utilisateurs', [UtilisateurController::class, 'index']);

Route::middleware('auth:api')->post('/commentaires', [UtilisateurController::class, 'message']);
Route::middleware(['auth:api', 'admin'])->get('/admin/messages', [UtilisateurController::class, 'getMessages']);
Route::middleware('auth:api')->get('/les5commentaires', [NoteController::class, 'getFiveComments']);

Route::middleware('auth:api')->get('/simulationssall', [UtilisateurController::class, 'indexSimulation']);

Route::middleware('auth:api')->put('/admin/simulations/{id}', [UtilisateurController::class, 'update']);
Route::middleware('auth:api')->group(function () {
    Route::delete('/simulations/{id}', [UtilisateurController::class, 'destroy']);
});

Route::middleware('auth:api')->delete('/utilisateurs/{id}', [UtilisateurController::class, 'destroyUser']);

// Route::put('/utilisateurs/{id}', [UtilisateurController::class, 'updateUser']);
Route::middleware('auth:api')->group(function () {
    Route::get('/cours', [CoursTelechargementController::class, 'listercours']);
   Route::get('/cours/{id}', [CoursTelechargementController::class, 'editCours']);
Route::put('/cours/{id}', [CoursTelechargementController::class, 'updateCours']);

});

Route::middleware('auth:api')->get('/utilisateurs/count', [UtilisateurController::class, 'count']);

Route::get('/simulations', [UtilisateurController::class, 'allsimuls']);
Route::middleware('auth:api')->get('/favoris-stats', [FavoriController::class, 'getFavorisStats']);
Route::middleware('auth:api')->get('/chapitres-telechargements', [CoursTelechargementController::class, 'chapitresTelechargements']);


Route::post('/visiteurs/track', [NoteController::class, 'track']);
Route::middleware('auth:api')->get('/visiteurs/count-by-route', [NoteController::class, 'getVisitsCountByRoute']);


Route::middleware('auth:api')->get('/visites-accueil', [NoteController::class, 'compterAccueil']);


Route::middleware(['auth:api'])->prefix('admin/commentaires')->group(function () {
    Route::get('/', [NoteController::class, 'index']);            // Tous les commentaires
    Route::get('/count', [NoteController::class, 'countNonLus']); // Compter les non lus
    Route::patch('/{id}/lu', [NoteController::class, 'markAsRead']);  // Marquer un commentaire comme lu
    Route::patch('/lu/tout', [NoteController::class, 'markAllAsRead']); // Tout marquer comme lu
});
Route::middleware('auth:api')->put('/admin/utilisateurs/{id}', [UtilisateurController::class, 'updateUserByAdmin']);

Route::middleware('auth:api')->delete('/courspdf/{id}', [CoursTelechargementController::class, 'softDelete']);
Route::post('/registerAdmin', [UtilisateurController::class, 'registerUseradmin']);

Route::middleware('auth:api')->delete('/notes/{id}', [NoteController::class, 'destroynotesperson']);

// route pour recherche user
  

Route::middleware('auth:api')->get('/utilisateursRecherche', [UtilisateurController::class, 'userfiltrer']);

Route::middleware('auth:api')->get('/coursRecherche', [CoursTelechargementController::class, 'coursfilter']);

Route::middleware('auth:api')->get('/simulationsRecherche', [CoursTelechargementController::class, 'search']);
