<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Add structured rejection reason to reports.
     * Used by the point system to determine point deductions.
     * Values: unproven (0 pts), irrelevant (-2 pts), fake (-10 pts)
     */
    public function up(): void
    {
        Schema::table('reports', function (Blueprint $table) {
            $table->string('rejection_reason')->nullable()->after('status');
        });
    }

    public function down(): void
    {
        Schema::table('reports', function (Blueprint $table) {
            $table->dropColumn('rejection_reason');
        });
    }
};
