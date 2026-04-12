<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ReportController;
use App\Http\Controllers\API\NotificationController;
use App\Http\Controllers\API\PointController;
use App\Http\Controllers\API\KopsisMenuController;
use App\Http\Controllers\API\ReportExportController;
use App\Http\Controllers\AdminController;
use App\Models\Category;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public Routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    // Reports Endpoints
    Route::get('/reports', [ReportController::class, 'index']);
    Route::post('/reports', [ReportController::class, 'store'])->middleware('verified.status');
    Route::get('/reports/{id}', [ReportController::class, 'show']);
    Route::patch('/reports/{id}/status', [ReportController::class, 'updateStatus']);
    Route::post('/reports/{id}/comments', [ReportController::class, 'addComment']);
    Route::delete('/reports/{id}', [AdminController::class, 'deleteReport']);

    // Admin Endpoints
    Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);
    Route::get('/admin/statistics', [AdminController::class, 'statistics']);
    Route::put('/admin/settings', [AdminController::class, 'updateSettings']);

    // Super Admin: User Management
    Route::get('/admin/users', [AdminController::class, 'listUsers']);
    Route::post('/admin/users', [AdminController::class, 'createAdmin']);
    Route::delete('/admin/users/{id}', [AdminController::class, 'deleteUser']);
    
    // User Verification Endpoints
    Route::get('/admin/users/pending', [AdminController::class, 'listPendingUsers']);
    Route::post('/admin/users/{id}/verify', [AdminController::class, 'verifyUser']);
    Route::post('/admin/users/{id}/reject', [AdminController::class, 'rejectUser']);

    // Categories Endpoint
    Route::get('/categories', function () {
        return response()->json(Category::all());
    });

    Route::get('/user', function (Request $request) {
        $user = $request->user();
        if ($user->role === 'teacher') {
            $user->load('teacherRoles');
        }
        return $user;
    });

    // User Profile Endpoints
    Route::put('/user/profile', [AuthController::class, 'updateProfile']);
    Route::post('/user/profile/photo', [AuthController::class, 'uploadProfilePhoto']);

    // Notification Endpoints (User)
    Route::get('/notifications', [NotificationController::class, 'userNotifications']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead']);

    // Notification Endpoints (Admin)
    Route::get('/admin/notifications', [NotificationController::class, 'adminNotifications']);

    // === POINT SYSTEM ROUTES ===
    Route::get('/points', [PointController::class, 'index']);
    Route::get('/points/history', [PointController::class, 'history']);
    Route::post('/redeem', [PointController::class, 'redeem']);
    Route::post('/redeem/verify', [PointController::class, 'verify']);
    Route::get('/kopsis-menus', [PointController::class, 'menus']);

    // === ADMIN KOPSIS MENU MANAGEMENT (Super Admin only) ===
    Route::get('/admin/kopsis-menus', [KopsisMenuController::class, 'index']);
    Route::post('/admin/kopsis-menus', [KopsisMenuController::class, 'store']);
    Route::put('/admin/kopsis-menus/{id}', [KopsisMenuController::class, 'update']);
    Route::delete('/admin/kopsis-menus/{id}', [KopsisMenuController::class, 'destroy']);

    // === EXCEL EXPORT ===
    Route::get('/admin/riwayat/export', [ReportExportController::class, 'export']);
});
