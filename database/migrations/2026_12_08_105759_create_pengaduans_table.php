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
    Schema::create('pengaduans', function (Blueprint $table) {
        $table->id();
        $table->bigInteger('user_id');
        $table->string('judul');
        $table->string('kategori')->nullable();
        $table->text('isi');
        $table->string('status')->default('baru');
        $table->text('tanggapan')->nullable();
        $table->timestamps();

        $table->foreign('user_id')
            ->references('id_user')
            ->on('users')
            ->cascadeOnDelete();
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengaduans');
    }
};
