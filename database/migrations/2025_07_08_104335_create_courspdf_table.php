<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('courspdf', function (Blueprint $table) {
            $table->id();
              // $table->string('matiere');
            $table->string('chemin');  // chemin relatif vers le fichier, ex: fichiers/nom.pdf
            $table->string('nom');     // nom affiché du cour
              $table->foreignId('utilisateur_id')->nullable()->constrained('utilisateurs')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courspdf');
    }
};
