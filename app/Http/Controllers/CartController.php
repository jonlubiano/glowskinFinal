<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display the cart page.
     */
    public function index()
    {
        // Get cart from session (default to empty array)
        $cart = Session::get('cart', []);

        return Inertia::render('Cart', [
            'cart' => $cart
        ]);
    }

    /**
     * Store a product in the cart.
     * This method is protected by 'auth' middleware in web.php.
     */
    public function store(Request $request)
    {
        // 1. Validate the incoming request
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        // 2. Find the product
        $product = Product::findOrFail($request->product_id);

        // 3. Get existing cart or create new one
        $cart = Session::get('cart', []);

        // 4. Check if product already exists in cart
        if (isset($cart[$product->id])) {
            $cart[$product->id]['quantity'] += $request->quantity;
        } else {
            // Add new item with design-relevant data
            $cart[$product->id] = [
                "id" => $product->id,
                "name" => $product->name,
                "quantity" => $request->quantity,
                "price" => $product->price,
                "image" => $product->image,
                "brand" => $product->brand ?? 'GlowSkin'
            ];
        }

        // 5. Save updated cart back to session
        Session::put('cart', $cart);

        /**
         * LOGIC:
         * If the user clicked "Buy Now", you might want to redirect them
         * straight to the checkout or cart page.
         * If they just clicked "Add to Cart", you can redirect back.
         */
        return redirect()->route('cart.index')->with('success', 'Product added to cart!');
    }

    /**
     * Remove item from cart.
     */
    public function destroy($id)
    {
        $cart = Session::get('cart', []);

        if (isset($cart[$id])) {
            unset($cart[$id]);
            Session::put('cart', $cart);
        }

        return redirect()->back();
    }
}
