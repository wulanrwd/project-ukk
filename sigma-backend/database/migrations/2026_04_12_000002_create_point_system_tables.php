<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Stores the aggregate point balance per user (one row per user)
        Schema::create('user_points', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->integer('total_points')->default(0);
            $table->timestamps();
        });

        // Ledger of every point change (earn, deduct, redeem)
        Schema::create('point_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('report_id')->nullable()->constrained()->nullOnDelete();
            $table->integer('change'); // can be negative
            $table->string('reason');
            $table->enum('type', ['earned', 'deducted', 'redeemed']);
            $table->timestamps();
        });

        // Menu items available for point redemption at the school kopsis
        Schema::create('kopsis_menus', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('image_path')->nullable();
            $table->integer('points_required');
            $table->integer('stock')->default(-1); // -1 = unlimited
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Tracks each redemption attempt with QR token and expiry
        Schema::create('redemptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('kopsis_menu_id')->constrained()->cascadeOnDelete();
            $table->integer('points_spent');
            $table->string('qr_token')->unique();
            $table->enum('status', ['pending', 'used', 'expired'])->default('pending');
            $table->timestamp('expires_at');
            $table->timestamp('used_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('redemptions');
        Schema::dropIfExists('kopsis_menus');
        Schema::dropIfExists('point_transactions');
        Schema::dropIfExists('user_points');
    }
};
