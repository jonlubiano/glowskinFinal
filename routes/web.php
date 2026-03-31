<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController; // ADDED: Imported your new controller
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

Route::get('/shop', [ProductController::class, 'index'])->name('shop.index');
Route::get('/product/{product}', [ProductController::class, 'show'])->name('product.show');

Route::get('/dashboard', function () {
    return redirect()->route('shop.index');
})->name('dashboard');

/*
|--------------------------------------------------------------------------
| Cart & Purchase (Auth Protected)
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {

    // Viewing the cart
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');

    // Adding to the cart
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');

    // Removing from the cart
    Route::delete('/cart/{product}', [CartController::class, 'destroy'])->name('cart.destroy');

    // The Direct Checkout/Order Summary page
    Route::get('/order-summary/{product}', [CartController::class, 'summary'])->name('order.summary');

    // UPDATED: Points to CheckoutController instead of CartController to save the order properly!
    Route::post('/checkout', [CheckoutController::class, 'placeOrder'])->name('checkout.process');
});

// The final success landing page
Route::get('/order-confirmed', function () {
    return Inertia::render('Success');
})->name('success');


/*
|--------------------------------------------------------------------------
| Admin Panel (Using 'admin' Guard)
|--------------------------------------------------------------------------
*/

// THE FIX: Pushes any physical visits of `/admin` straight to the admin login portal
Route::redirect('/admin', '/admin/login');

Route::prefix('admin')->group(function () {

    // Admin Login (Guests only)
    Route::middleware('guest:admin')->group(function () {
        Route::get('/login', [AdminController::class, 'login'])->name('admin.login');
        Route::post('/login', [AdminController::class, 'authenticate'])->name('admin.login.submit');
    });

    // Admin Dashboard (Must be logged in as Admin)
    Route::middleware('auth:admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');

        // Products Management
        Route::get('/products', [AdminController::class, 'products'])->name('admin.products');
        Route::get('/products/create', [AdminController::class, 'createProduct'])->name('admin.products.create');
        Route::post('/products', [AdminController::class, 'storeProduct'])->name('admin.products.store');
        Route::get('/products/{product}/edit', [AdminController::class, 'editProduct'])->name('admin.products.edit');
        Route::put('/products/{product}', [AdminController::class, 'updateProduct'])->name('admin.products.update');
        Route::delete('/products/{product}', [AdminController::class, 'destroyProduct'])->name('admin.products.destroy');

        // FIXED: Pointing these to the Controller so they can load database data!
        Route::get('/orders', [AdminController::class, 'orders'])->name('admin.orders');
        Route::get('/reviews', [AdminController::class, 'reviews'])->name('admin.reviews');

        // Settings can remain static if it doesn't need database data yet
        Route::get('/settings', function () { return Inertia::render('Admin/Settings'); })->name('admin.settings');

        Route::post('/logout', [AdminController::class, 'logout'])->name('admin.logout');
    });
});

/*
|--------------------------------------------------------------------------
| Authentication Routes (Breeze)
|--------------------------------------------------------------------------
*/
require __DIR__.'/auth.php';
