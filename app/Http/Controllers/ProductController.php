<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display the main shop page with all products.
     */
    public function index()
    {
        return inertia('Shop', [
            'products' => Product::all() //
        ]);
    }

    /**
     * Display a specific product's details.
     * This handles the click event from your Shop page.
     */
    public function show($id)
    {
        // Find the product by ID or return a 404 error if not found
        $product = Product::findOrFail($id);

        // This leads to the ProductDetail.jsx page you designed in Figma
        return inertia('ProductDetail', [
            'product' => $product
        ]);
    }
}
