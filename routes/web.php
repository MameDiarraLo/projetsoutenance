<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UtilisateurController;
use App\Http\Controllers\SimulationController;
use App\Http\Controllers\Favori;
use App\Http\Controllers\FavoriController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::view('/{any}', 'welcome')->where('any', '.*');