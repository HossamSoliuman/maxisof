<?php

namespace Database\Seeders;

use App\Models\BaseUnit;
use Illuminate\Database\Seeder;

class DefaultBaseUnitSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $baseUnits = [
            ['id' => 1, 'name' => 'pies'],
            ['id' => 2, 'name' => 'milimetros'],
            ['id' => 3, 'name' => 'centimetros'],
            ['id' => 4, 'name' => 'metros'],
            ['id' => 5, 'name' => 'metros cubicos'],
            ['id' => 6, 'name' => 'kilogramos'],
            ['id' => 7, 'name' => 'libras'],
            ['id' => 8, 'name' => 'toneladas'],
            ['id' => 9, 'name' => 'unidad'],
            ['id' => 10, 'name' => 'cajas'],
            ['id' => 11, 'name' => 'docena'],
            ['id' => 12, 'name' => 'bulto'],
            ['id' => 13, 'name' => 'galon'],
            ['id' => 14, 'name' => 'litro'],
        ];
        foreach ($baseUnits as $baseUnit) {
            BaseUnit::create($baseUnit);
        }
    }
}
