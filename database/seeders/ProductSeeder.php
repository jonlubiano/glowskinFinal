<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        // 16 Skincare Products exactly matching your public/images folder
        $products = [
            // Row 1
            ['brand' => 'ANUA', 'name' => 'Anua Azelaic Acid', 'price' => 22.00, 'image' => 'anua-azelaic.png', 'cat' => 'Serum'],
            ['brand' => 'ANUA', 'name' => 'Niacinamide 10% Serum', 'price' => 24.00, 'image' => 'anua-niacinamide.png', 'cat' => 'Serum'],
            ['brand' => 'BELO', 'name' => 'Belo SunExpert SPF 50', 'price' => 12.00, 'image' => 'belo.png', 'cat' => 'Sunscreen'],
            ['brand' => 'CERAVE', 'name' => 'Moisturizing Cream', 'price' => 18.00, 'image' => 'cerave.png', 'cat' => 'Moisturizer'],

            // Row 2
            ['brand' => 'CERAVE', 'name' => 'Foaming Facial Cleanser', 'price' => 16.00, 'image' => 'ceravecleanser.png', 'cat' => 'Cleanser'],
            ['brand' => 'CETAPHIL', 'name' => 'Daily Facial Moisturizer', 'price' => 15.00, 'image' => 'cetaphil.png', 'cat' => 'Moisturizer'],
            ['brand' => 'CETAPHIL', 'name' => 'Bright Healthy Radiance', 'price' => 20.00, 'image' => 'cetaphil-bright.png', 'cat' => 'Moisturizer'],
            ['brand' => 'DR. ALTHEA', 'name' => 'Vitamin C Boosting Serum', 'price' => 26.00, 'image' => 'dr-althea.png', 'cat' => 'Serum'],

            // Row 3
            ['brand' => 'JOSEON', 'name' => 'Beauty of Joseon Ginseng', 'price' => 19.00, 'image' => 'joseon.png', 'cat' => 'Serum'],
            ['brand' => 'LA ROCHE-POSAY', 'name' => 'Effaclar Duo(+)', 'price' => 28.00, 'image' => 'laroche-effaclar.png', 'cat' => 'Treatment'],
            ['brand' => 'MEDICUBE', 'name' => 'Zero Pore Pad', 'price' => 32.00, 'image' => 'medicube.png', 'cat' => 'Treatment'],
            ['brand' => 'NEUTROGENA', 'name' => 'Hydro Boost Water Gel', 'price' => 25.00, 'image' => 'neutrogena.png', 'cat' => 'Moisturizer'],

            // Row 4
            ['brand' => 'THE ORDINARY', 'name' => 'Hyaluronic Acid 2% + B5', 'price' => 11.00, 'image' => 'ordinary-ha.png', 'cat' => 'Serum'],
            ['brand' => 'PURITO', 'name' => 'Deep Sea Pure Water Cream', 'price' => 17.00, 'image' => 'purito.png', 'cat' => 'Moisturizer'],
            ['brand' => 'ROUND LAB', 'name' => 'Birch Juice Sunscreen', 'price' => 21.00, 'image' => 'roundlab.png', 'cat' => 'Sunscreen'],
            ['brand' => 'SKINTIFIC', 'name' => '5X Ceramide Barrier Repair', 'price' => 15.00, 'image' => 'skintific.png', 'cat' => 'Moisturizer'],
        ];

        foreach ($products as $p) {
            Product::create([
                'brand' => $p['brand'],
                'name' => $p['name'],
                'price' => $p['price'],
                'image' => $p['image'],
                'category' => $p['cat'],
            ]);
        }
    }
}
