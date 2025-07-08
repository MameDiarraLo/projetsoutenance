 <?php
 use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UtilisateurController;
use App\Http\Controllers\SimulationController;
use App\Http\Controllers\Favori;
use App\Http\Controllers\FavoriController;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Utilisateur;
use App\Http\Controllers\CoursTelechargementController;


Route::post('/simulations', [ UtilisateurController::class, 'store']);

Route::middleware('auth:api')->get('/me', function (Request $request) {
    return response()->json([
        'user' => $request->user()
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

Route::middleware('auth:api')->group(function () {
    Route::post('/courspdf', [CoursTelechargementController::class, 'store']);
});

// Route::middleware('auth:api')->get('/lescourspdf', [CoursTelechargementController::class, 'index']);
// Test temporaire : sans middleware auth:api

Route::get('/lescourspdf', [CoursTelechargementController::class, 'index']);

Route::middleware('auth:api')->post('/telecharger/{id}', [CoursTelechargementController::class, 'enregistrer']);