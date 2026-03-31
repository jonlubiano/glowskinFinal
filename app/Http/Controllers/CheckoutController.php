<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    /**
     * Store the placed order into the database.
     */
    public function placeOrder(Request $request)
    {
        $request->validate([
            'customer_name' => 'required|string|max:255',
            'total' => 'required|numeric',
            'cart_items' => 'required|array',
            'cart_items.*.id' => 'required|exists:products,id',
            'cart_items.*.qty' => 'required|integer|min:1',
        ]);

        // Wrap in a database transaction to ensure total data integrity
        DB::beginTransaction();

        try {
            // 1. Create the Order
            $order = Order::create([
                'customer_name' => $request->customer_name,
                'total' => $request->total,
                'status' => 'Paid', // Assuming instant payment for now
            ]);

            // 2. Attach the products to the order with quantities via pivot table
            foreach ($request->cart_items as $item) {
                $order->products()->attach($item['id'], [
                    'quantity' => $item['qty'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();

            // INERTIA UPDATE: Redirect back with a flash session success message
            return redirect()->back()->with('success', 'Order placed successfully!');

        } catch (\Exception $e) {
            DB::rollBack();

            // INERTIA UPDATE: Redirect back with an error flash message
            return redirect()->back()->withErrors([
                'error' => 'Failed to save order. ' . $e->getMessage()
            ]);
        }
    }
}
