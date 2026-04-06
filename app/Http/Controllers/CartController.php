<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $sessionCart = session()->get('cart', []);
        $cartItems = [];
        $subtotal = 0;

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
        $tax = $subtotal * 0.10;
        $total = $subtotal + $shipping + $tax;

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
            $cart[$id] = ["quantity" => $request->quantity ?? 1];
        }

        session()->put('cart', $cart);
        return back();
    }

    public function destroy($id)
    {
        $cart = session()->get('cart', []);
        if (isset($cart[$id])) {
            unset($cart[$id]);
            session()->put('cart', $cart);
        }
        return back();
    }

    public function checkout(Request $request)
    {
        session()->forget('cart');
        return redirect()->route('success');
    }

    public function summary(Request $request)
    {
        $cartItems = [];
        $subtotal = 0;

        // "Buy Now" flow (ignores active cart session)
        if ($request->has('product')) {
            $product = Product::findOrFail($request->product);
            $subtotal = $product->price;
            $cartItems[] = [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'image' => $product->image,
                'quantity' => 1,
            ];
        }
        // "Cart Checkout" flow (pulls everything mapped in session)
        else {
            $sessionCart = session()->get('cart', []);
            if (empty($sessionCart)) {
                return redirect()->route('shop.index')->with('error', 'Your cart is empty.');
            }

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
        }

        $shipping = 5.00;
        $tax = $subtotal * 0.10;
        $total = $subtotal + $shipping + $tax;

        return Inertia::render('OrderSummary', [
            'cartItems' => $cartItems,
            'summary' => [
                'subtotal' => round($subtotal, 2),
                'shipping' => round($shipping, 2),
                'tax' => round($tax, 2),
                'total' => round($total, 2)
            ]
        ]);
    }
}
