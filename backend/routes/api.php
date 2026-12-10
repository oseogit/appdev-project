<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\CustomerServicePreferenceController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'profile']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Services
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/all', [ServiceController::class, 'all']);
    Route::put('/services/{service}', [ServiceController::class, 'update']);

    // Customer Service Preferences
    Route::get('/service-preferences', [CustomerServicePreferenceController::class, 'index']);
    Route::post('/service-preferences', [CustomerServicePreferenceController::class, 'store']);
});

// Temporary test route
Route::get('/test-api', function () {
    return response()->json([
        'message' => 'Labadab API is working!'
    ]);
});
