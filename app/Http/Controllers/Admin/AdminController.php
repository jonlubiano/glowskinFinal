<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Order; // Added this import to stop the VS Code error!
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function login()
    {
        return Inertia::render('Admin/Login');
    }

    public function authenticate(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::guard('admin')->attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->intended(route('admin.dashboard'));
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->onlyInput('email');
    }

    public function dashboard()
    {
        return Inertia::render('Admin/Dashboard');
    }

    public function products()
    {
        $products = Product::latest()->get();
        return Inertia::render('Admin/Products', [
            'products' => $products
        ]);
    }

    public function storeProduct(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
        ]);

        Product::create([
            'name' => $request->name,
            'brand' => $request->brand,
            'category' => $request->category,
            'price' => $request->price,
            'description' => $request->description,
            'image' => $request->image ?? 'moisturizing-cream.png',
        ]);

        return redirect()->route('admin.products')->with('success', 'Product created successfully!');
    }

    public function orders()
    {
        // Now that the Order model is imported, we can call it directly!
        $orders = Order::with('products')->latest()->get();

        return Inertia::render('Admin/Orders', [
            'orders' => $orders
        ]);
    }

    public function reviews()
    {
        $reviews = [
            ['id' => 1, 'customer' => 'Alice', 'rating' => 5, 'comment' => 'Perfect for my sensitive skin!', 'date' => 'Mar 31, 2026'],
            ['id' => 2, 'customer' => 'Bob', 'rating' => 4, 'comment' => 'Very hydrating but a bit pricey.', 'date' => 'Mar 28, 2026'],
        ];

        return Inertia::render('Admin/Reviews', [
            'reviews' => $reviews
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route('home');
    }
}
