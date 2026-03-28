<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Show the Admin Login page.
     */
    public function login()
    {
        return Inertia::render('Admin/Login');
    }

    /**
     * Handle the admin login submission.
     */
    public function authenticate(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        // Uses the 'admin' guard configured in config/auth.php
        if (Auth::guard('admin')->attempt($credentials)) {
            $request->session()->regenerate();

            return redirect()->intended('/admin/dashboard');
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ]);
    }

    /**
     * Show the Admin Dashboard with analytics.
     */
    public function dashboard()
    {
        return Inertia::render('Admin/Dashboard');
    }

    /**
     * Show the Product Portfolio & Ordering table.
     */
    public function products()
    {
        // Fetches products and adds SKUs/Stock levels for the admin table
        return Inertia::render('Admin/Products', [
            'products' => Product::all()->map(function($product) {
                return [
                    'id' => $product->id,
                    'brand' => $product->brand,
                    'name' => $product->name,
                    'price' => $product->price,
                    'image' => $product->image_path,
                    'sku' => strtoupper(substr($product->brand, 0, 3)) . '-' . $product->id,
                    'stock' => rand(10, 50), // Simulated stock for your "Stock Level" column
                ];
            })
        ]);
    }

    /**
     * Handle Admin Logout.
     */
    public function logout(Request $request)
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/admin/login');
    }
}
