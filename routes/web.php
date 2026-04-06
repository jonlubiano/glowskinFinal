<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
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

// CLICKABLE HERO NAVS: Pointing to the ProductController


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

    // The order summary page (No wildcards so it reads the cart cleanly)
    Route::get('/order-summary', [CartController::class, 'summary'])->name('order.summary');

    // Points to CheckoutController to process orders
    Route::post('/checkout', [CheckoutController::class, 'placeOrder'])->name('checkout.process');

    // The final success landing page secured behind auth
    Route::get('/order-confirmed', function () {
        return Inertia::render('Success');
    })->name('success');
});


/*
|--------------------------------------------------------------------------
| Admin Panel (Using 'admin' Guard)
|--------------------------------------------------------------------------
*/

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

        // Products Management - Explicitly named to match your frontend route() helpers
        Route::get('/products', [AdminController::class, 'products'])->name('admin.products');
        Route::get('/products/create', [AdminController::class, 'createProduct'])->name('admin.products.create');
        Route::post('/products', [AdminController::class, 'storeProduct'])->name('admin.products.store');
        Route::get('/products/{product}/edit', [AdminController::class, 'editProduct'])->name('admin.products.edit');
        Route::put('/products/{product}', [AdminController::class, 'updateProduct'])->name('admin.products.update');
        Route::delete('/products/{product}', [AdminController::class, 'destroyProduct'])->name('admin.products.destroy');

        Route::get('/orders', [AdminController::class, 'orders'])->name('admin.orders');
        Route::get('/reviews', [AdminController::class, 'reviews'])->name('admin.reviews');

        Route::get('/settings', function () { return Inertia::render('Admin/Settings'); })->name('admin.settings');

        Route::post('/logout', [AdminController::class, 'logout'])->name('admin.logout');
    });
});

require __DIR__.'/auth.php';
