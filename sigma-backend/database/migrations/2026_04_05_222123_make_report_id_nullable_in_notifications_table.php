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
        Schema::table('notifications', function (Blueprint $table) {
            // Drop the existing foreign key constraint
            $table->dropForeign(['report_id']);
            // Make column nullable
            $table->unsignedBigInteger('report_id')->nullable()->change();
            // Re-add foreign key with nullable support
            $table->foreign('report_id')->references('id')->on('reports')->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('notifications', function (Blueprint $table) {
            $table->dropForeign(['report_id']);
            $table->unsignedBigInteger('report_id')->nullable(false)->change();
            $table->foreign('report_id')->references('id')->on('reports')->cascadeOnDelete();
        });
    }
};
