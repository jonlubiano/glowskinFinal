<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    /**
     * Display the admin login page.
     */
    public function login()
    {
        return Inertia::render('Admin/Login');
    }

    /**
     * Authenticate the admin.
     */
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
        ]);
    }

    /**
     * Display the main admin dashboard.
     */
    public function dashboard()
    {
        return Inertia::render('Admin/Dashboard');
    }

    /**
     * Display the products management page.
     */
    public function products()
    {
        return Inertia::render('Admin/Products', [
            'products' => Product::latest()->get()
        ]);
    }

    /**
     * Display the orders management page with live database data.
     */
    public function orders()
    {
        // 1. Fetch orders from the database using your 'products' relationship
        // 2. Map the data so it fits the structure your Order.jsx expects
        $orders = Order::with('products')->latest()->get()->map(function($order) {
            return [
                'id' => $order->id,
                'customer_name' => $order->customer_name,
                'date' => $order->created_at->format('Y-m-d'),
                'status' => ucfirst($order->status), 
                'items' => $order->products->map(function($product) {
                    return [
                        'name' => $product->name,
                        'qty'  => $product->pivot->quantity, // Accesses 'quantity' from the pivot table
                        'price' => $product->price
                    ];
                }),
                'total' => $order->total
            ];
        });

        return Inertia::render('Admin/Orders', [
            'orders' => $orders
        ]);
    }

    /**
     * Display the product reviews page.
     */
    public function reviews()
    {
        $mockReviews = [
            [
                'id' => 1,
                'customer_name' => 'Sarah Jenkins',
                'product_name' => 'Foaming Facial Cleanser',
                'rating' => 5,
                'comment' => 'This cleanser cleared up my skin in a week!',
                'date' => '2026-04-05',
            ],
            [
                'id' => 2,
                'customer_name' => 'Michael Ross',
                'product_name' => 'Moisturizing Cream',
                'rating' => 4,
                'comment' => 'Very hydrating but a little too thick for my morning routine.',
                'date' => '2026-04-03',
            ],
        ];

        return Inertia::render('Admin/Reviews', [
            'reviews' => $mockReviews
        ]);
    }

    /**
     * Display the create product page.
     */
    public function createProduct()
    {
        return Inertia::render('Admin/CreateProduct');
    }

    /**
     * Store a newly created product.
     */
    public function storeProduct(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'image' => 'nullable|string'
        ]);

        Product::create($validated);

        return redirect()->route('admin.products')->with('success', 'Product added successfully!');
    }

    /**
     * Display the edit product page.
     */
    public function editProduct(Product $product)
    {
        return Inertia::render('Admin/EditProduct', [
            'product' => $product
        ]);
    }

    /**
     * Update the specified product.
     */
    public function updateProduct(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'image' => 'nullable|string'
        ]);

        $product->update($validated);

        return redirect()->route('admin.products')->with('success', 'Product updated successfully!');
    }

    /**
     * Delete a product.
     */
    public function destroyProduct(Product $product)
    {
        $product->delete();

        return redirect()->route('admin.products')->with('success', 'Product deleted successfully!');
    }

    /**
     * Log the admin out.
     */
    public function logout(Request $request)
    {
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route('admin.login');
    }
}