<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\Admin\AdminController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Routes (Browsing)
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('LandingPage');
})->name('home');

// Shop and Product Details are public so guests can see products
Route::get('/shop', [ProductController::class, 'index'])->name('shop.index');
Route::get('/product/{product}', [ProductController::class, 'show'])->name('product.show');

/**
 * FIX: Dashboard Redirect
 * Laravel Breeze/Auth often redirects to 'dashboard' by default.
 * Since you don't have a dashboard page, we redirect it back to the shop.
 */
Route::get('/dashboard', function () {
    return redirect()->route('shop.index');
})->name('dashboard');

/*
|--------------------------------------------------------------------------
| Cart & Purchase (Auth Protected)
|--------------------------------------------------------------------------
*/

// Viewing the cart page
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');

/**
 * CRITICAL: The "Add to Cart" and "Buy" Logic
 * By adding 'auth' middleware here, any unauthenticated request to
 * this route will trigger the redirect to your "Welcome Back" login page.
 */
Route::post('/cart', [CartController::class, 'store'])
    ->middleware('auth')
    ->name('cart.store');

// Success page after purchase
Route::get('/order-confirmed', function () {
    return Inertia::render('Success');
})->name('success');


/*
|--------------------------------------------------------------------------
| Admin Panel (Using 'admin' Guard)
|--------------------------------------------------------------------------
*/

Route::prefix('admin')->group(function () {

    // Admin Login (Guests only)
    Route::middleware('guest:admin')->group(function () {
        Route::get('/login', [AdminController::class, 'login'])->name('admin.login');
        Route::post('/login', [AdminController::class, 'authenticate'])->name('admin.login.submit');
    });

    // Admin Dashboard (Must be logged in as Admin)
    Route::middleware('auth:admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
        Route::get('/products', [AdminController::class, 'products'])->name('admin.products');

        Route::get('/orders', function () {
            return Inertia::render('Admin/Orders');
        })->name('admin.orders');

        Route::get('/reviews', function () {
            return Inertia::render('Admin/Reviews');
        })->name('admin.reviews');

        Route::get('/settings', function () {
            return Inertia::render('Admin/Settings');
        })->name('admin.settings');

        Route::post('/logout', [AdminController::class, 'logout'])->name('admin.logout');
    });
});

/*
|--------------------------------------------------------------------------
| Authentication Routes (Breeze)
|--------------------------------------------------------------------------
*/
require __DIR__.'/auth.php';
