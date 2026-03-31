<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display the shopping cart.
     */
    public function index()
    {
        // 1. Grab cart array from session (looks like: [4 => ['quantity' => 1]])
        $sessionCart = session()->get('cart', []);

        $cartItems = [];
        $subtotal = 0;

        // 2. Loop through session product IDs and pull real DB data
        foreach ($sessionCart as $productId => $details) {
            $product = Product::find($productId);

            if ($product) {
                $itemTotal = $product->price * $details['quantity'];
                $subtotal += $itemTotal;

                $cartItems[] = [
                    'id' => $product->id,
                    'name' => $product->name,
                    'price' => $product->price,
                    'image' => $product->image,
                    'quantity' => $details['quantity'],
                ];
            }
        }

        $shipping = count($cartItems) > 0 ? 5.00 : 0;
        $tax = $subtotal * 0.10; // 10% estimated sales tax
        $total = $subtotal + $shipping + $tax;

        // 3. Pass that live mapped array to the Inertia page
        return Inertia::render('Cart', [
            'cartItems' => $cartItems,
            'summary' => [
                'subtotal' => round($subtotal, 2),
                'shipping' => round($shipping, 2),
                'tax' => round($tax, 2),
                'total' => round($total, 2)
            ]
        ]);
    }

    /**
     * Store a new item in the cart.
     */
    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'nullable|integer|min:1'
        ]);

        $cart = session()->get('cart', []);
        $id = $request->product_id;

        if (isset($cart[$id])) {
            $cart[$id]['quantity']++;
        } else {
            $cart[$id] = [
                "quantity" => $request->quantity ?? 1
            ];
        }

        session()->put('cart', $cart);

        return back();
    }

    /**
     * Remove an item from the cart.
     */
    public function destroy($id)
    {
        $cart = session()->get('cart', []);

        if (isset($cart[$id])) {
            unset($cart[$id]);
            session()->put('cart', $cart);
        }

        return back();
    }

    /**
     * Handle the final "Place Order" submission.
     */
    public function checkout(Request $request)
    {
        session()->forget('cart');
        return redirect()->route('success');
    }

    /**
     * NEW METHOD ADDED HERE
     * Display the order summary/checkout page for a specific product.
     */
    public function summary($productId)
    {
        // 1. Find the product in the database by its ID or throw a 404
        $product = Product::findOrFail($productId);

        $shipping = 5.00;
        $tax = $product->price * 0.10; // 10% estimated sales tax
        $total = $product->price + $shipping + $tax;

        // 2. Render that beautiful OrderSummary page and pass the data to it
        return Inertia::render('OrderSummary', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'image' => $product->image,
                'description' => $product->description
            ],
            'summary' => [
                'subtotal' => round($product->price, 2),
                'shipping' => round($shipping, 2),
                'tax' => round($tax, 2),
                'total' => round($total, 2)
            ]
        ]);
    }
}
