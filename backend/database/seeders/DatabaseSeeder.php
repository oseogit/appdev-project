<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\Service;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Branch::updateOrCreate(
            ['name' => 'Labadab Muntinlupa'],
            ['address' => 'Anuva Residences, East Service Road, Brgy. Buli, Muntinlupa City']
        );

        $services = [
            ['Full service: wash, dry, fold', 'kg', 40, 'Drop off and pick up fast, fresh and folded.'],
            ['Self service: wash', 'load', 60, 'Astron detergent and fabcon included.'],
            ['Self service: dry', 'load', 50, 'Use our dryers.'],
        ];

        foreach ($services as [$name, $unit, $price, $description]) {
            Service::updateOrCreate(
                ['name' => $name],
                [
                    'unit' => $unit,
                    'price' => $price,
                    'description' => $description,
                    'is_active' => true
                ]
            );
        }
    }
}
